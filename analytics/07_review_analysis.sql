USE shopzone_db;

-- 1. Total Reviews
SELECT
    COUNT(review_id) AS total_reviews
FROM reviews;

-- 2. Rating Distribution
SELECT
    rating,
    COUNT(review_id) AS total_reviews
FROM reviews
GROUP BY rating
ORDER BY rating DESC;

-- 3. Average Product Rating
SELECT
    p.product_name,
    ROUND(AVG(r.rating), 2) AS average_rating,
    COUNT(r.review_id) AS total_reviews
FROM reviews r
JOIN products p
    ON r.product_id = p.product_id
GROUP BY p.product_id, p.product_name
ORDER BY average_rating DESC;