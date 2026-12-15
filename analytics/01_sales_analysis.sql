USE shopzone_db;

-- 1. Total Sales Revenue
SELECT
    SUM(total_amount) AS total_revenue
FROM orders;

-- 2. Total Number of Orders
SELECT
    COUNT(order_id) AS total_orders
FROM orders;

-- 3. Average Order Value
SELECT
    ROUND(AVG(total_amount), 2) AS average_order_value
FROM orders;