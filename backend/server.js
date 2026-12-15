
const express = require("express");
const db = require("./db");

const app = express();
const PORT = 5000;

// =========================================
// MIDDLEWARE
// =========================================

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

app.use(express.json());

// =========================================
// HOME ROUTE
// =========================================

app.get("/", (req, res) => {
    res.send("Welcome to ShopZone Backend!");
});

// =========================================
// ADD NEW PRODUCT
// =========================================

app.post("/api/products", (req, res) => {

    const {
        product_name,
        category,
        price,
        stock,
        description
    } = req.body;

    if (!product_name || !category || price === undefined) {
        return res.status(400).json({
            success: false,
            message: "Product name, category and price are required"
        });
    }

    if (!Number.isFinite(Number(price)) || Number(price) < 0) {
        return res.status(400).json({
            success: false,
            message: "Price must be a valid non-negative number"
        });
    }

    if (
        stock !== undefined &&
        (!Number.isInteger(Number(stock)) || Number(stock) < 0)
    ) {
        return res.status(400).json({
            success: false,
            message: "Stock must be a non-negative whole number"
        });
    }

    const sql = `
        INSERT INTO products
        (product_name, category, price, stock, description)
        VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
        product_name,
        category,
        Number(price),
        stock === undefined ? 0 : Number(stock),
        description || null
    ];

    db.query(sql, values, (err, result) => {

        if (err) {
            console.error("Add Product Error:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to add product"
            });
        }

        res.status(201).json({
            success: true,
            message: "Product added successfully!",
            productId: result.insertId
        });
    });
});

// =========================================
// GET ALL PRODUCTS
// =========================================

app.get("/api/products", (req, res) => {

    db.query("SELECT * FROM products", (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to fetch products"
            });
        }

        res.json({
            success: true,
            count: results.length,
            data: results
        });
    });
});

// =========================================
// UPDATE PRODUCT
// =========================================

app.put("/api/products/:id", (req, res) => {

    const productId = Number(req.params.id);

    const {
        product_name,
        category,
        price,
        stock,
        description
    } = req.body;

    if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    if (
        !product_name ||
        !category ||
        price === undefined ||
        !Number.isFinite(Number(price)) ||
        Number(price) < 0 ||
        !Number.isInteger(Number(stock)) ||
        Number(stock) < 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide valid product details"
        });
    }

    const sql = `
        UPDATE products
        SET product_name = ?,
            category = ?,
            price = ?,
            stock = ?,
            description = ?
        WHERE product_id = ?
    `;

    const values = [
        product_name,
        category,
        Number(price),
        Number(stock),
        description || null,
        productId
    ];

    db.query(sql, values, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to update product"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.json({
            success: true,
            message: "Product updated successfully!"
        });
    });
});

// =========================================
// GET PRODUCT BY ID
// =========================================

app.get("/api/products/:id", (req, res) => {

    const productId = Number(req.params.id);

    if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    db.query(
        "SELECT * FROM products WHERE product_id = ?",
        [productId],
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Unable to fetch product"
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }

            res.json({
                success: true,
                data: results[0]
            });
        }
    );
});

// =========================================
// GET ALL CUSTOMERS
// =========================================

app.get("/api/customers", (req, res) => {

    db.query("SELECT * FROM customers", (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to fetch customers"
            });
        }

        res.json({
            success: true,
            count: results.length,
            data: results
        });
    });
});

// =========================================
// GET TOTAL CUSTOMERS COUNT
// =========================================

app.get("/api/customers/count", (req, res) => {

    db.query(
        "SELECT COUNT(*) AS total FROM customers",
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Unable to count customers"
                });
            }

            res.json({
                success: true,
                totalCustomers: results[0].total
            });
        }
    );
});

// =========================================
// GET CUSTOMER BY EMAIL
// =========================================

app.get("/api/customers/by-email", (req, res) => {

    const email = String(req.query.email || "")
        .trim()
        .toLowerCase();

    if (!email) {
        return res.status(400).json({
            success: false,
            message: "Customer email is required"
        });
    }

    const sql = `
        SELECT
            customer_id,
            first_name,
            last_name,
            email,
            city,
            status
        FROM customers
        WHERE email = ?
    `;

    db.query(sql, [email], (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to fetch customer"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.json({
            success: true,
            data: results[0]
        });
    });
});

// =========================================
// GET ALL ORDERS
// =========================================

app.get("/api/orders", (req, res) => {

    const sql = `
        SELECT
            order_id,
            customer_id,
            order_date,
            total_amount,
            order_status
        FROM orders
        ORDER BY order_date DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error("Orders API Error:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch orders"
            });
        }

        res.json({
            success: true,
            count: results.length,
            data: results
        });
    });
});

// =========================================
// GET ALL PAYMENTS
// =========================================

app.get("/api/payments", (req, res) => {

    const sql = `
        SELECT
            payment_id,
            order_id,
            payment_method,
            amount,
            payment_status,
            payment_date
        FROM payments
        ORDER BY payment_date DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error("Payments API Error:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch payments"
            });
        }

        res.json({
            success: true,
            count: results.length,
            data: results
        });
    });
});

// =========================================
// GET ALL REVIEWS
// =========================================

app.get("/api/reviews", (req, res) => {

    const sql = `
        SELECT
            review_id,
            customer_id,
            product_id,
            rating,
            review_text,
            review_date
        FROM reviews
        ORDER BY review_date DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error("Reviews API Error:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch reviews"
            });
        }

        res.json({
            success: true,
            count: results.length,
            data: results
        });
    });
});

// =========================================
// PLACE NEW ORDER API
// =========================================

app.post("/api/orders", (req, res) => {

    const { customer_id, items, payment_method } = req.body;

    if (
        !Number.isInteger(Number(customer_id)) ||
        Number(customer_id) <= 0 ||
        !Array.isArray(items) ||
        items.length === 0 ||
        !["UPI", "Card", "Net Banking", "Cash on Delivery"].includes(payment_method)
    ) {
        return res.status(400).json({
            success: false,
            message: "Valid customer, items and payment method are required"
        });
    }

    db.beginTransaction((err) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to start order transaction"
            });
        }

        const customerSql =
            "SELECT customer_id FROM customers WHERE customer_id = ?";

        db.query(customerSql, [Number(customer_id)], (err, customers) => {

            if (err || customers.length === 0) {
                return db.rollback(() => {
                    res.status(err ? 500 : 404).json({
                        success: false,
                        message: err
                            ? "Customer verification failed"
                            : "Customer not found"
                    });
                });
            }

            let totalAmount = 0;
            let processed = 0;
            let failed = false;

            const orderItems = [];

            function rollback(message, status = 400) {

                if (failed) return;

                failed = true;

                db.rollback(() => {
                    res.status(status).json({
                        success: false,
                        message
                    });
                });
            }

            items.forEach((item) => {

                if (
                    !Number.isInteger(Number(item.product_id)) ||
                    Number(item.product_id) <= 0 ||
                    !Number.isInteger(Number(item.quantity)) ||
                    Number(item.quantity) <= 0
                ) {
                    return rollback("Invalid product ID or quantity");
                }

                if (failed) return;

                const sql = `
                    SELECT product_id, product_name, price, stock
                    FROM products
                    WHERE product_id = ?
                    FOR UPDATE
                `;

                db.query(sql, [Number(item.product_id)], (err, products) => {

                    if (failed) return;

                    if (err) {
                        return rollback("Unable to check product stock", 500);
                    }

                    if (products.length === 0) {
                        return rollback("Product not found");
                    }

                    const product = products[0];
                    const quantity = Number(item.quantity);

                    if (product.stock < quantity) {
                        return rollback(
                            "Insufficient stock for " + product.product_name
                        );
                    }

                    const price = Number(product.price);
                    const subtotal = price * quantity;

                    totalAmount += subtotal;

                    orderItems.push({
                        product_id: product.product_id,
                        quantity,
                        unit_price: price,
                        subtotal
                    });

                    processed++;

                    if (processed === items.length && !failed) {
                        saveOrder();
                    }
                });
            });

            function saveOrder() {

                db.query(
                    `INSERT INTO orders
                    (customer_id, total_amount, order_status)
                    VALUES (?, ?, 'Pending')`,
                    [Number(customer_id), totalAmount],
                    (err, result) => {

                        if (err) {
                            return rollback("Unable to create order", 500);
                        }

                        const orderId = result.insertId;
                        let completed = 0;

                        orderItems.forEach((item) => {

                            const itemSql = `
                                INSERT INTO order_items
                                (order_id, product_id, quantity, unit_price, subtotal)
                                VALUES (?, ?, ?, ?, ?)
                            `;

                            db.query(
                                itemSql,
                                [
                                    orderId,
                                    item.product_id,
                                    item.quantity,
                                    item.unit_price,
                                    item.subtotal
                                ],
                                (err) => {

                                    if (err) {
                                        return rollback("Unable to save order items", 500);
                                    }

                                    db.query(
                                        "UPDATE products SET stock = stock - ? WHERE product_id = ?",
                                        [item.quantity, item.product_id],
                                        (err) => {

                                            if (err) {
                                                return rollback("Unable to update stock", 500);
                                            }

                                            completed++;

                                            if (completed === orderItems.length) {

                                                db.query(
                                                    `INSERT INTO payments
                                                    (order_id, payment_method, amount, payment_status)
                                                    VALUES (?, ?, ?, 'Pending')`,
                                                    [orderId, payment_method, totalAmount],
                                                    (err) => {

                                                        if (err) {
                                                            return rollback("Unable to save payment", 500);
                                                        }

                                                        db.commit((err) => {

                                                            if (err) {
                                                                return rollback("Unable to complete order", 500);
                                                            }

                                                            res.status(201).json({
                                                                success: true,
                                                                message: "Order placed successfully!",
                                                                order_id: orderId,
                                                                total_amount: totalAmount,
                                                                order_status: "Pending",
                                                                payment_status: "Pending"
                                                            });
                                                        });
                                                    }
                                                );
                                            }
                                        }
                                    );
                                }
                            );
                        });
                    }
                );
            }
        });
    });
});

// =========================================
// CANCEL ORDER API
// =========================================

app.put("/api/orders/:id/cancel", (req, res) => {

    const orderId = Number(req.params.id);

    if (!Number.isInteger(orderId) || orderId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid order ID"
        });
    }

    db.beginTransaction((err) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to start cancellation"
            });
        }

        db.query(
            "SELECT order_id, order_status FROM orders WHERE order_id = ? FOR UPDATE",
            [orderId],
            (err, orders) => {

                if (err || orders.length === 0) {
                    return db.rollback(() => {
                        res.status(err ? 500 : 404).json({
                            success: false,
                            message: err
                                ? "Unable to find order"
                                : "Order not found"
                        });
                    });
                }

                const status = orders[0].order_status;

                if (!["Pending", "Confirmed"].includes(status)) {
                    return db.rollback(() => {
                        res.status(400).json({
                            success: false,
                            message: "Only Pending or Confirmed orders can be cancelled"
                        });
                    });
                }

                db.query(
                    "SELECT product_id, quantity FROM order_items WHERE order_id = ?",
                    [orderId],
                    (err, items) => {

                        if (err) {
                            return db.rollback(() => {
                                res.status(500).json({
                                    success: false,
                                    message: "Unable to fetch order items"
                                });
                            });
                        }

                        if (items.length === 0) {
                            return db.rollback(() => {
                                res.status(400).json({
                                    success: false,
                                    message: "No order items found"
                                });
                            });
                        }

                        let completed = 0;
                        let failed = false;

                        function rollback(message) {

                            if (failed) return;

                            failed = true;

                            db.rollback(() => {
                                res.status(500).json({
                                    success: false,
                                    message
                                });
                            });
                        }

                        items.forEach((item) => {

                            db.query(
                                "UPDATE products SET stock = stock + ? WHERE product_id = ?",
                                [item.quantity, item.product_id],
                                (err) => {

                                    if (err) {
                                        return rollback("Unable to restore product stock");
                                    }

                                    completed++;

                                    if (completed === items.length && !failed) {

                                        db.query(
                                            "UPDATE orders SET order_status = 'Cancelled' WHERE order_id = ?",
                                            [orderId],
                                            (err) => {

                                                if (err) {
                                                    return rollback("Unable to cancel order");
                                                }

                                                db.commit((err) => {

                                                    if (err) {
                                                        return rollback("Unable to complete cancellation");
                                                    }

                                                    res.json({
                                                        success: true,
                                                        message: "Order cancelled successfully!",
                                                        order_id: orderId,
                                                        order_status: "Cancelled",
                                                        stock_restored: true
                                                    });
                                                });
                                            }
                                        );
                                    }
                                }
                            );
                        });
                    }
                );
            }
        );
    });
});

// =========================================
// GET ORDER DETAILS
// =========================================

app.get("/api/orders/:id/details", (req, res) => {

    const orderId = Number(req.params.id);

    if (!Number.isInteger(orderId) || orderId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid order ID"
        });
    }

    const sql = `
        SELECT
            o.order_id,
            o.customer_id,
            CONCAT(c.first_name, ' ', c.last_name) AS customer_name,
            o.order_date,
            o.total_amount,
            o.order_status,
            oi.product_id,
            p.product_name,
            oi.quantity,
            oi.unit_price,
            oi.subtotal,
            pay.payment_method,
            pay.payment_status
        FROM orders o
        JOIN customers c ON o.customer_id = c.customer_id
        JOIN order_items oi ON o.order_id = oi.order_id
        JOIN products p ON oi.product_id = p.product_id
        LEFT JOIN payments pay ON o.order_id = pay.order_id
        WHERE o.order_id = ?
    `;

    db.query(sql, [orderId], (err, results) => {

        if (err) {
            console.error("Order Details API Error:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to fetch order details"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.json({
            success: true,
            data: results
        });
    });
});

// =========================================
// SHOPZONE SMART SHOPPING ASSISTANT API
// =========================================



app.post("/api/ai/chat", (req, res) => {
    const message = String(req.body.message || "").trim();

    if (!message) {
        return res.status(400).json({
            success: false,
            message: "Please enter a message."
        });
    }

    if (message.length > 500) {
        return res.status(400).json({
            success: false,
            message: "Message is too long."
        });
    }

    const text = message.toLowerCase()
        .replace(/[₹,]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    // GREETINGS
    if (/^(hi|hello|hey|hii|good morning|good evening)\b/.test(text)) {
        return res.json({
            success: true,
            type: "greeting",
            reply: "Hello! Welcome to ShopZone. I can help you discover products, compare prices, find products within your budget and explore categories. What are you looking for?",
            products: []
        });
    }

    // THANK YOU
    if (/\b(thanks|thank you|thankyou)\b/.test(text)) {
        return res.json({
            success: true,
            type: "information",
            reply: "You're welcome! I'm always here to help you shop at ShopZone.",
            products: []
        });
    }

    // HELP
    if (/\b(help|what can you do|how can you help)\b/.test(text)) {
        return res.json({
            success: true,
            type: "help",
            reply: "I can help you find products by name or category, search within your budget, check product prices and stock, recommend products using customer ratings and sales, and provide basic order and payment information.",
            products: []
        });
    }

    // PAYMENT
    if (/\b(payment|pay|upi|cash on delivery|cod)\b/.test(text)) {
        return res.json({
            success: true,
            type: "information",
            reply: "For payment assistance, please check the payment options shown during ShopZone checkout. Available methods depend on your checkout configuration.",
            products: []
        });
    }

    // ORDER STATUS
    if (/\b(track|tracking|order status|my order|where is my order)\b/.test(text)) {
        return res.json({
            success: true,
            type: "information",
            reply: "You can check your order status in the My Orders section of ShopZone.",
            products: []
        });
    }

    // RETURNS AND REFUNDS
    if (/\b(return|refund|exchange)\b/.test(text)) {
        return res.json({
            success: true,
            type: "information",
            reply: "For return, refund or exchange assistance, please check the order details and return options in your ShopZone account.",
            products: []
        });
    }

    // RECOMMENDATION INTENT
    const isRecommendation =
        /\b(recommend|recommendation|suggest|suggestion|best)\b/i.test(text);

    // BUDGET DETECTION
    const budgetMatch = text.match(
        /\b(?:under|below|less than|within|upto|up to|budget of)\s*₹?\s*(\d+(?:\.\d+)?)\b/i
    );

    let maxPrice = null;

    if (budgetMatch) {
        maxPrice = Number(budgetMatch[1]);
    }

    // REMOVE BUDGET NUMBER
    let searchText = text.replace(
        /\b(?:under|below|less than|within|upto|up to|budget of)\s*₹?\s*\d+(?:\.\d+)?\b/gi,
        " "
    );

    // STOP WORDS
    const stopWords = [
        "show", "me", "all", "find", "search", "for",
        "the", "a", "an", "is", "are", "available",
        "with", "their", "price", "prices", "product",
        "products", "under", "below", "less", "than",
        "within", "budget", "of", "rupees", "rs",
        "in", "stock", "please", "i", "want", "need",
        "do", "you", "have", "any", "what", "which",
        "can", "suggest", "recommend", "some", "buy",
        "get", "give", "your", "shopzone",
        "best", "good", "cheap", "cheapest", "items",
        "item", "category", "categories", "list",
        "tell", "about", "something"
    ];

    let keywords = searchText
        .replace(/[^\w\s]/g, " ")
        .split(/\s+/)
        .filter(word =>
            word.length > 1 &&
            !stopWords.includes(word) &&
            !/^\d+$/.test(word)
        );

    // BASIC PLURAL HANDLING
    keywords = keywords.map(word => {
        if (word.endsWith("ies") && word.length > 4) {
            return word.slice(0, -3) + "y";
        }

        if (word.endsWith("s") && !word.endsWith("ss") && word.length > 3) {
            return word.slice(0, -1);
        }

        return word;
    });

    // CATEGORY PRIORITY SEARCH
    const availableCategories = [
        "Beauty",
        "Books",
        "Electronics",
        "Fashion",
        "Home & Kitchen",
        "Shoes",
        "Sports",
        "Toys"
    ];

    const matchedCategory = availableCategories.find(category =>
        text.includes(category.toLowerCase())
    );

    // BUILD SQL CONDITIONS
    const conditions = [];
    const values = [];

    if (matchedCategory) {
        conditions.push("p.category = ?");
        values.push(matchedCategory);

    } else if (keywords.length > 0) {

        const keywordConditions = [];

        keywords.forEach(word => {
            keywordConditions.push(
                "(p.product_name LIKE ? OR p.category LIKE ? OR p.description LIKE ?)"
            );

            const searchTerm = `%${word}%`;

            values.push(searchTerm, searchTerm, searchTerm);
        });

        conditions.push(`(${keywordConditions.join(" OR ")})`);
    }

    // APPLY BUDGET
    if (maxPrice !== null && Number.isFinite(maxPrice)) {
        conditions.push("p.price <= ?");
        values.push(maxPrice);
    }

    // ONLY AVAILABLE PRODUCTS
    conditions.push("p.stock > 0");

    // RECOMMENDATION SORTING
    const orderBy = isRecommendation
        ? `
            COALESCE(r.avg_rating, 0) DESC,
            COALESCE(r.total_reviews, 0) DESC,
            COALESCE(o.units_sold, 0) DESC,
            p.price ASC
        `
        : "p.price ASC";

    const limit = isRecommendation ? 5 : 10;

    // SMART PRODUCT QUERY
    const sql = `
        SELECT
            p.product_id,
            p.product_name,
            p.category,
            p.price,
            p.stock,
            p.description,

            ROUND(r.avg_rating, 2) AS average_rating,
            COALESCE(r.total_reviews, 0) AS total_reviews,
            COALESCE(o.units_sold, 0) AS units_sold

        FROM products p

        LEFT JOIN (
            SELECT
                product_id,
                AVG(rating) AS avg_rating,
                COUNT(*) AS total_reviews
            FROM reviews
            GROUP BY product_id
        ) r ON p.product_id = r.product_id

        LEFT JOIN (
            SELECT
                product_id,
                SUM(quantity) AS units_sold
            FROM order_items
            GROUP BY product_id
        ) o ON p.product_id = o.product_id

        WHERE ${conditions.join(" AND ")}

        ORDER BY ${orderBy}

        LIMIT ${limit}
    `;

    console.log("USER MESSAGE:", message);
    console.log("MATCHED CATEGORY:", matchedCategory);
    console.log("RECOMMENDATION:", isRecommendation);
    console.log("SQL QUERY:", sql, values);

    db.query(sql, values, (err, products) => {

        if (err) {
            console.error("ShopZone Assistant Error:", err);

            return res.status(500).json({
                success: false,
                message: "Unable to search products right now."
            });
        }

        if (!products || products.length === 0) {
            return res.json({
                success: true,
                type: "no-results",
                reply: "I couldn't find matching products currently in stock. Try another product name, category or budget.",
                products: []
            });
        }

        // FORMAT PRODUCT DATA
        const formattedProducts = products.map(product => ({
            product_id: product.product_id,
            product_name: product.product_name,
            category: product.category || "General",
            price: Number(product.price),
            stock: Number(product.stock),
            description: product.description || "",
            average_rating: product.average_rating === null
                ? null
                : Number(product.average_rating),
            total_reviews: Number(product.total_reviews),
            units_sold: Number(product.units_sold)
        }));

        // RESPONSE MESSAGE
        let reply;

        if (isRecommendation) {

            reply = `Here are my top ${formattedProducts.length} product recommendations from ShopZone${maxPrice !== null ? ` within your budget of ₹${maxPrice.toLocaleString("en-IN")}` : ""}. Recommendations are ranked using customer ratings, review counts and sales data.`;

        } else if (maxPrice !== null) {

            reply = `Here are the available products within your budget of ₹${maxPrice.toLocaleString("en-IN")}.`;

        } else if (keywords.length === 0) {

            reply = "Here are some products currently available at ShopZone.";

        } else {

            reply = `I found ${formattedProducts.length} product(s) for you at ShopZone.`;
        }

        return res.json({
            success: true,
            type: isRecommendation ? "recommendations" : "products",
            reply,
            products: formattedProducts
        });
    });
});


// =========================================
// START SHOPZONE SERVER
// =========================================

app.listen(PORT, () => {
    console.log(`ShopZone Server running at http://localhost:${PORT}`);
});
