
ALTER TABLE user_alerts ADD COLUMN price_threshold REAL;
ALTER TABLE user_alerts ADD COLUMN alert_type TEXT DEFAULT 'availability';
ALTER TABLE user_alerts ADD COLUMN last_notified_at DATETIME;
