
CREATE TABLE price_tracking (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER,
  platform_name TEXT,
  price REAL,
  currency TEXT DEFAULT 'GBP',
  ticket_type TEXT,
  availability_status TEXT,
  last_checked_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_preferences (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT,
  full_name TEXT,
  email TEXT,
  phone TEXT,
  address_line1 TEXT,
  address_line2 TEXT,
  city TEXT,
  postal_code TEXT,
  country TEXT,
  preferred_payment_method TEXT,
  budget_limit REAL,
  auto_fill_enabled BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE alert_notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT,
  match_id INTEGER,
  alert_type TEXT,
  message TEXT,
  price_threshold REAL,
  is_read BOOLEAN DEFAULT 0,
  sent_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_price_tracking_match ON price_tracking(match_id);
CREATE INDEX idx_user_preferences_user ON user_preferences(user_id);
CREATE INDEX idx_notifications_user ON alert_notifications(user_id);
