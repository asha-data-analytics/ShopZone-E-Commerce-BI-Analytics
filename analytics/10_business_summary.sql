USE shopzone_db;

SELECT
    COUNT(order_id) AS total_orders,
    ROUND(SUM(total_amount), 2) AS total_revenue,
    ROUND(AVG(total_amount), 2) AS average_order_value,
    ROUND(SUM(total_amount) * 0.30, 2) AS estimated_profit,
    COUNT(DISTINCT customer_id) AS unique_customers
FROM orders;
USE shopzone_db;

SHOW TABLES;
USE shopzone_db;

SELECT * FROM customers;