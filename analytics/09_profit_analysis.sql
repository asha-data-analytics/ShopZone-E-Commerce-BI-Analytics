USE shopzone_db;

ALTER TABLE products
ADD COLUMN cost_price DECIMAL(10,2) DEFAULT 0;
-- Demo Cost Price (Assumed 70% of Selling Price)

UPDATE products
SET cost_price = ROUND(price * 0.70, 2);
-- 1. Product-wise Profit

SELECT
    product_name,
    price AS selling_price,
    cost_price,
    ROUND(price - cost_price, 2) AS profit_per_unit
FROM products
ORDER BY profit_per_unit DESC;

-- 2. Category-wise Estimated Profit

SELECT
    p.category,
    ROUND(SUM((oi.unit_price - p.cost_price) * oi.quantity), 2)
        AS estimated_profit
FROM order_items oi
JOIN products p
    ON oi.product_id = p.product_id
GROUP BY p.category
ORDER BY estimated_profit DESC;