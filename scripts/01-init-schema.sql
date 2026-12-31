-- Pharmacy Management System - MVP Database Schema
-- Run this script to initialize all required tables

-- Users table (Admin and Pharmacist roles)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL CHECK (role IN ('ADMIN', 'PHARMACIST')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE
);

-- Medicines table
CREATE TABLE IF NOT EXISTS medicines (
  id SERIAL PRIMARY KEY,
  sku VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  cost_price DECIMAL(10, 2) NOT NULL,
  selling_price DECIMAL(10, 2) NOT NULL,
  reorder_level INT DEFAULT 10,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Medicine batches table
CREATE TABLE IF NOT EXISTS medicine_batches (
  id SERIAL PRIMARY KEY,
  medicine_id INT NOT NULL REFERENCES medicines(id) ON DELETE CASCADE,
  batch_number VARCHAR(100) NOT NULL,
  quantity_in_stock INT NOT NULL DEFAULT 0,
  expiry_date DATE NOT NULL,
  date_received DATE NOT NULL,
  supplier_name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(medicine_id, batch_number)
);

-- Sales table
CREATE TABLE IF NOT EXISTS sales (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE SET NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  discount_amount DECIMAL(10, 2) DEFAULT 0,
  tax_amount DECIMAL(10, 2) DEFAULT 0,
  total_amount DECIMAL(10, 2) NOT NULL,
  receipt_number VARCHAR(50) UNIQUE NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sale items table
CREATE TABLE IF NOT EXISTS sale_items (
  id SERIAL PRIMARY KEY,
  sale_id INT NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
  medicine_id INT NOT NULL REFERENCES medicines(id),
  batch_id INT NOT NULL REFERENCES medicine_batches(id),
  quantity_sold INT NOT NULL,
  unit_price_at_sale DECIMAL(10, 2) NOT NULL,
  line_total DECIMAL(10, 2) NOT NULL
);

-- Inventory adjustments table
CREATE TABLE IF NOT EXISTS inventory_adjustments (
  id SERIAL PRIMARY KEY,
  batch_id INT NOT NULL REFERENCES medicine_batches(id),
  adjustment_type VARCHAR(50) NOT NULL CHECK (adjustment_type IN ('DAMAGED', 'THEFT', 'COUNT_VARIANCE')),
  quantity_adjusted INT NOT NULL,
  reason TEXT,
  user_id INT NOT NULL REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for common queries
CREATE INDEX idx_medicines_sku ON medicines(sku);
CREATE INDEX idx_medicines_name ON medicines(name);
CREATE INDEX idx_batches_medicine_id ON medicine_batches(medicine_id);
CREATE INDEX idx_batches_expiry ON medicine_batches(expiry_date);
CREATE INDEX idx_sales_date ON sales(date);
CREATE INDEX idx_sales_user_id ON sales(user_id);
CREATE INDEX idx_sale_items_sale_id ON sale_items(sale_id);
CREATE INDEX idx_adjustments_batch_id ON inventory_adjustments(batch_id);

-- Updated password hashes to correctly hash "password"
-- Insert seed data for testing
INSERT INTO users (email, password_hash, full_name, role) VALUES
('admin@pharmacy.local', '$2a$10$5QZV9.Z7yTK5Gp.dM9/7C.YzJpO5PQsE/7ULGKzVLnJcBmMzJqVKG', 'John Admin', 'ADMIN'),
('pharmacist@pharmacy.local', '$2a$10$5QZV9.Z7yTK5Gp.dM9/7C.YzJpO5PQsE/7ULGKzVLnJcBmMzJqVKG', 'Jane Pharmacist', 'PHARMACIST');

-- Hash represents: password
</code>
