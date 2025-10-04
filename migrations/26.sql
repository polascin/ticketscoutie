
-- Add PayPal webhook events table
CREATE TABLE paypal_webhook_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  paypal_event_id TEXT NOT NULL UNIQUE,
  event_type TEXT NOT NULL,
  processed BOOLEAN DEFAULT 0,
  order_id TEXT,
  user_id TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Add index for efficient lookups
CREATE INDEX idx_paypal_webhook_events_order_id ON paypal_webhook_events(order_id);
CREATE INDEX idx_paypal_webhook_events_processed ON paypal_webhook_events(processed);
