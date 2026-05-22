CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  twofa_secret TEXT,
  kyc_status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  pair TEXT NOT NULL,
  type TEXT NOT NULL,
  side TEXT NOT NULL,
  price NUMERIC(18,8),
  quantity NUMERIC(18,8) NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS trades (
  id SERIAL PRIMARY KEY,
  buy_order_id INT,
  sell_order_id INT,
  pair TEXT NOT NULL,
  price NUMERIC(18,8) NOT NULL,
  quantity NUMERIC(18,8) NOT NULL,
  executed_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS balances (
  user_id INT NOT NULL REFERENCES users(id),
  asset TEXT NOT NULL,
  available NUMERIC(24,8) NOT NULL DEFAULT 0,
  locked NUMERIC(24,8) NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, asset)
);

CREATE TABLE IF NOT EXISTS alerts (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  pair TEXT NOT NULL,
  condition TEXT NOT NULL,
  value NUMERIC(24,8) NOT NULL,
  triggered BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS earn_subscriptions (
  user_id INT NOT NULL REFERENCES users(id),
  product_id TEXT NOT NULL,
  amount NUMERIC(24,8) NOT NULL,
  start_date TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, product_id, start_date)
);
