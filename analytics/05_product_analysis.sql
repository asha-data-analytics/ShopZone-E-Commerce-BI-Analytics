USE shopzone_db;

-- 1. Total Products
SELECT
    COUNT(product_id) AS total_products
FROM products;

-- 2. Category-wise Product Count
SELECT
    category,
    COUNT(product_id) AS total_products
FROM products
GROUP BY category
ORDER BY total_products DESC;

-- 3. Highest Priced Products
SELECT
    product_name,
    category,
    price
FROM products
ORDER BY price DESC
LIMIT 5;

-- 4. Low Stock Products
SELECT
    product_name,
    stock
FROM products
WHERE stock < 10
ORDER BY stock ASC;