-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =========================
-- CATEGORIES
-- =========================
CREATE TABLE IF NOT EXISTS categories (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT NOT NULL,
  slug         TEXT NOT NULL UNIQUE,
  description  TEXT NOT NULL,
  image        TEXT NOT NULL,
  created_at   TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =========================
-- PRODUCTS
-- =========================
CREATE TABLE IF NOT EXISTS products (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  price         NUMERIC(12,2) NOT NULL,
  old_price     NUMERIC(12,2),
  currency      VARCHAR(3) NOT NULL DEFAULT 'EGP',

  images        JSONB NOT NULL DEFAULT '[]'::jsonb,
  tags          JSONB NOT NULL DEFAULT '[]'::jsonb,
  specs         JSONB NOT NULL DEFAULT '{}'::jsonb,

  category_id   UUID NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,

  brand         TEXT NOT NULL,
  rating        NUMERIC(2,1) NOT NULL DEFAULT 0,
  reviews_count INT NOT NULL DEFAULT 0,
  stock         INT NOT NULL DEFAULT 0,
  sku           TEXT NOT NULL UNIQUE,

  views         INT NOT NULL DEFAULT 0,
  purchases     INT NOT NULL DEFAULT 0,

  description   TEXT NOT NULL,
  created_at    TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_created_at ON products(created_at);

-- =========================
-- CUSTOMERS (linked to users table you already have)
-- users.id is BIGINT because User extends PanacheEntity
-- =========================
CREATE TABLE IF NOT EXISTS customers (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  phone      TEXT,
  address    TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =========================
-- ORDERS + ORDER ITEMS
-- =========================
CREATE TABLE IF NOT EXISTS orders (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id  UUID NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  status       TEXT NOT NULL DEFAULT 'PENDING',
  total_amount NUMERIC(12,2) NOT NULL DEFAULT 0,
  currency     CHAR(3) NOT NULL DEFAULT 'EGP',
  created_at   TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id   UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  unit_price NUMERIC(12,2) NOT NULL,
  quantity   INT NOT NULL,
  line_total NUMERIC(12,2) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_orders_customer_id ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);