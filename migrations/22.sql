
-- Add plan tracking columns to user preferences
ALTER TABLE user_preferences ADD COLUMN current_plan TEXT DEFAULT 'free';
ALTER TABLE user_preferences ADD COLUMN plan_expires_at DATETIME;
ALTER TABLE user_preferences ADD COLUMN trial_started_at DATETIME;
ALTER TABLE user_preferences ADD COLUMN trial_expires_at DATETIME;
ALTER TABLE user_preferences ADD COLUMN monthly_alert_count INTEGER DEFAULT 0;
ALTER TABLE user_preferences ADD COLUMN monthly_alert_reset_date DATE;

-- Add SMS notification settings
ALTER TABLE user_preferences ADD COLUMN sms_notifications_enabled BOOLEAN DEFAULT 0;
ALTER TABLE user_preferences ADD COLUMN email_notifications_enabled BOOLEAN DEFAULT 1;
ALTER TABLE user_preferences ADD COLUMN advance_notification_hours INTEGER DEFAULT 24;

-- Add auto-purchasing settings
ALTER TABLE user_preferences ADD COLUMN auto_purchase_max_price REAL;
ALTER TABLE user_preferences ADD COLUMN auto_purchase_preferred_sections TEXT;
ALTER TABLE user_preferences ADD COLUMN auto_purchase_notification_method TEXT DEFAULT 'email';

-- Create price alert history table
CREATE TABLE price_alert_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  match_id INTEGER NOT NULL,
  alert_type TEXT NOT NULL,
  old_price REAL,
  new_price REAL,
  price_threshold REAL,
  platform_name TEXT,
  notification_sent BOOLEAN DEFAULT 0,
  notification_method TEXT DEFAULT 'email',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create auto-purchase attempts table
CREATE TABLE auto_purchase_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  match_id INTEGER NOT NULL,
  platform_name TEXT NOT NULL,
  ticket_price REAL NOT NULL,
  attempt_status TEXT DEFAULT 'pending',
  attempt_details TEXT,
  confirmation_required BOOLEAN DEFAULT 1,
  confirmed_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create notification delivery log
CREATE TABLE notification_delivery_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  notification_type TEXT NOT NULL,
  delivery_method TEXT NOT NULL,
  recipient TEXT NOT NULL,
  subject TEXT,
  message TEXT,
  delivery_status TEXT DEFAULT 'pending',
  delivered_at DATETIME,
  error_message TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
