USE shopzone_db;

SELECT
    p.category,
    SUM(oi.subtotal) AS total_sales
FROM order_items oi
JOIN products p
    ON oi.product_id = p.product_id
GROUP BY p.category
ORDER BY total_sales DESC;