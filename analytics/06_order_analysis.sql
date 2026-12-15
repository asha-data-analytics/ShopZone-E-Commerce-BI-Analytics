USE shopzone_db;

-- 1. Order Status Analysis
SELECT
    order_status,
    COUNT(order_id) AS total_orders
FROM orders
GROUP BY order_status
ORDER BY total_orders DESC;

-- 2. Total Orders by Date
SELECT
    DATE(order_date) AS order_date,
    COUNT(order_id) AS total_orders,
    SUM(total_amount) AS total_sales
FROM orders
GROUP BY DATE(order_date)
ORDER BY order_date;

-- 3. Highest Value Orders
SELECT
    order_id,
    customer_id,
    total_amount,
    order_status
FROM orders
ORDER BY total_amount DESC
LIMIT 5;