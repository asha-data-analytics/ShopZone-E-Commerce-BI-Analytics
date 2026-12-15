USE shopzone_db;

SELECT
    payment_method,
    payment_status,
    COUNT(payment_id) AS total_transactions,
    SUM(amount) AS total_amount
FROM payments
GROUP BY payment_method, payment_status
ORDER BY total_amount DESC;