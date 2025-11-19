-- SQL Schema for products table
-- This schema is used with SQLite database

CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
);

-- Index for better query performance
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);

