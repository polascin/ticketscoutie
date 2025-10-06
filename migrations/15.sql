
CREATE TABLE user_plan_payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  plan_type TEXT NOT NULL,
  billing_cycle TEXT NOT NULL,
  amount REAL NOT NULL,
  currency TEXT DEFAULT 'GBP',
  payment_method TEXT NOT NULL,
  payment_reference TEXT,
  payment_status TEXT DEFAULT 'pending',
  confirmed_by TEXT,
  confirmed_at DATETIME,
  expires_at DATETIME,
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payment_notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  payment_id INTEGER NOT NULL,
  notification_type TEXT NOT NULL,
  recipient_email TEXT,
  recipient_phone TEXT,
  subject TEXT,
  message TEXT,
  status TEXT DEFAULT 'pending',
  sent_at DATETIME,
  error_message TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_user_plan_payments_user_id ON user_plan_payments(user_id);
CREATE INDEX idx_user_plan_payments_status ON user_plan_payments(payment_status);
CREATE INDEX idx_payment_notifications_payment_id ON payment_notifications(payment_id);
