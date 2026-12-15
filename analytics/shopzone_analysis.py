import os
import mysql.connector
import pandas as pd

connection = mysql.connector.connect(
    host=os.getenv("DB_HOST", "localhost"),
    user=os.getenv("DB_USER", "root"),
    password=os.getenv("DB_PASSWORD", ""),
    database=os.getenv("DB_NAME", "shopzone_db")
)

print("Database Connected Successfully!")

# Fetch data
customers = pd.read_sql("SELECT * FROM customers", connection)
products = pd.read_sql("SELECT * FROM products", connection)
orders = pd.read_sql("SELECT * FROM orders", connection)
order_items = pd.read_sql("SELECT * FROM order_items", connection)
payments = pd.read_sql("SELECT * FROM payments", connection)
reviews = pd.read_sql("SELECT * FROM reviews", connection)

print("\nCUSTOMERS:", customers.shape)
print("PRODUCTS:", products.shape)
print("ORDERS:", orders.shape)
print("ORDER ITEMS:", order_items.shape)
print("PAYMENTS:", payments.shape)
print("REVIEWS:", reviews.shape)

connection.close()
