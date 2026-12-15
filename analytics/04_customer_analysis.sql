USE shopzone_db;

-- 1. Total Customers
SELECT
    COUNT(customer_id) AS total_customers
FROM customers;

-- 2. Active and Inactive Customers
SELECT
    status,
    COUNT(customer_id) AS total_customers
FROM customers
GROUP BY status;

-- 3. City-wise Customer Distribution
SELECT
    city,
    COUNT(customer_id) AS total_customers
FROM customers
GROUP BY city
ORDER BY total_customers DESC;