CREATE DATABASE IF NOT EXISTS auto_top_parts CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE auto_top_parts;

CREATE TABLE users (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  phone VARCHAR(40),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE admins (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('owner','manager','staff') NOT NULL DEFAULT 'manager',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  last_login_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(160) NOT NULL,
  slug VARCHAR(180) NOT NULL UNIQUE,
  description TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  category_id BIGINT UNSIGNED NULL,
  category_name VARCHAR(160) NOT NULL,
  slug VARCHAR(190) NOT NULL UNIQUE,
  name VARCHAR(190) NOT NULL,
  vehicle_brand VARCHAR(120) NOT NULL,
  product_type VARCHAR(120) NOT NULL,
  sku VARCHAR(100) UNIQUE,
  price DECIMAL(12,2) NOT NULL DEFAULT 0,
  primary_image VARCHAR(500),
  description TEXT,
  specs JSON,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  INDEX idx_products_search (name, vehicle_brand, product_type),
  INDEX idx_products_featured (featured, is_active)
);

CREATE TABLE inventory (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  product_id BIGINT UNSIGNED NOT NULL UNIQUE,
  stock_quantity INT NOT NULL DEFAULT 0,
  low_stock_threshold INT NOT NULL DEFAULT 3,
  warehouse_location VARCHAR(160),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_inventory_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE settings (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  setting_key VARCHAR(120) NOT NULL UNIQUE,
  setting_value TEXT,
  setting_group VARCHAR(80) NOT NULL DEFAULT 'website',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE banners (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(190) NOT NULL,
  subtitle TEXT,
  image_url VARCHAR(500) NOT NULL,
  cta_label VARCHAR(120),
  cta_url VARCHAR(500),
  locale ENUM('en','ms') NOT NULL DEFAULT 'en',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE messages (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(190) NOT NULL,
  phone VARCHAR(40),
  message TEXT NOT NULL,
  status ENUM('new','read','replied','archived') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO categories (name, slug, description, sort_order) VALUES
('Gearbox Systems', 'gearbox-systems', 'Automatic, manual, CVT, and drivetrain assemblies.', 1),
('Engine & Service Parts', 'engine-service-parts', 'Critical replacement parts for reliable vehicle uptime.', 2),
('Electrical Modules', 'electrical-modules', 'Sensors, control units, and diagnostic-ready components.', 3),
('Performance Components', 'performance-components', 'Premium parts for enhanced response and durability.', 4)
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO settings (setting_key, setting_value, setting_group) VALUES
('logoUrl', '/brand/top-auto-parts-logo-cropped.jpeg', 'branding'),
('whatsapp', '601170055040', 'contact'),
('email', 'ali.rezai.2002@icloud.com', 'contact'),
('tiktok', 'https://www.tiktok.com/@autotopparts', 'social'),
('address', 'Kuala Lumpur, Malaysia', 'contact'),
('mapsEmbed', 'https://www.google.com/maps?q=Kuala%20Lumpur%20Malaysia&output=embed', 'contact')
ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value);

-- Demo password is "rezai007". Replace with a generated bcrypt hash before production.
INSERT INTO admins (name, email, password_hash, role) VALUES
('Auto Top Parts Owner', 'ali.rezai.2002@icloud.com', '$2b$10$KSGOQJeOEzieT6PMgg/f1ekmTkb9z.aKdMoukANEqQIVn12D75/5O', 'owner')
ON DUPLICATE KEY UPDATE email = VALUES(email);
