
-- Fix duplicate active role assignments by keeping the most recent one
DELETE FROM user_role_assignments 
WHERE id NOT IN (
  SELECT MAX(id) 
  FROM user_role_assignments 
  WHERE is_active = 1 
  GROUP BY user_id
) AND is_active = 1;

-- Add missing indexes for better performance
CREATE INDEX IF NOT EXISTS idx_cache_entries_key_expires ON cache_entries(cache_key, expires_at);
CREATE INDEX IF NOT EXISTS idx_matches_venue ON matches(venue);
CREATE INDEX IF NOT EXISTS idx_price_tracking_currency ON price_tracking(currency);
CREATE INDEX IF NOT EXISTS idx_user_preferences_email_verified ON user_preferences(email_notifications_enabled);
CREATE INDEX IF NOT EXISTS idx_user_preferences_sms_verified ON user_preferences(sms_notifications_enabled);
CREATE INDEX IF NOT EXISTS idx_system_metrics_value ON system_metrics(metric_value);
CREATE INDEX IF NOT EXISTS idx_api_usage_response_status ON api_usage_log(response_status);
CREATE INDEX IF NOT EXISTS idx_api_usage_response_time ON api_usage_log(response_time_ms);
CREATE INDEX IF NOT EXISTS idx_alert_notifications_type ON alert_notifications(alert_type);
CREATE INDEX IF NOT EXISTS idx_password_security_action_success ON password_security_log(action_type, success);
CREATE INDEX IF NOT EXISTS idx_user_activity_ip ON user_activity_log(ip_address);

-- Add performance optimization indexes for complex queries
CREATE INDEX IF NOT EXISTS idx_matches_composite ON matches(match_date, is_high_demand, league_id);
CREATE INDEX IF NOT EXISTS idx_user_alerts_composite ON user_alerts(user_id, is_active, alert_type);
CREATE INDEX IF NOT EXISTS idx_price_tracking_composite ON price_tracking(match_id, platform_name, last_checked_at);
CREATE INDEX IF NOT EXISTS idx_user_role_assignments_composite ON user_role_assignments(user_id, is_active, role_id);

-- Cleanup old temporary data that may accumulate
DELETE FROM cache_entries WHERE expires_at < datetime('now', '-7 days');
DELETE FROM email_verifications WHERE expires_at < datetime('now', '-30 days') AND is_verified = 0;
DELETE FROM user_phone_verifications WHERE expires_at < datetime('now', '-30 days') AND is_verified = 0;
DELETE FROM user_sessions WHERE expires_at < datetime('now', '-30 days');

-- Add data quality check constraints through triggers (SQLite compatible)
CREATE TRIGGER IF NOT EXISTS validate_match_date_future
  BEFORE INSERT ON matches
  WHEN NEW.match_date < datetime('now', '-1 day')
  BEGIN
    SELECT RAISE(ABORT, 'Match date cannot be more than 1 day in the past');
  END;

CREATE TRIGGER IF NOT EXISTS validate_price_positive
  BEFORE INSERT ON price_tracking
  WHEN NEW.price <= 0
  BEGIN
    SELECT RAISE(ABORT, 'Price must be positive');
  END;

CREATE TRIGGER IF NOT EXISTS validate_alert_threshold_positive
  BEFORE INSERT ON user_alerts
  WHEN NEW.price_threshold IS NOT NULL AND NEW.price_threshold <= 0
  BEGIN
    SELECT RAISE(ABORT, 'Price threshold must be positive');
  END;

-- Update timestamps trigger for better data consistency
CREATE TRIGGER IF NOT EXISTS update_matches_timestamp
  BEFORE UPDATE ON matches
  BEGIN
    UPDATE matches SET updated_at = datetime('now') WHERE id = NEW.id;
  END;

CREATE TRIGGER IF NOT EXISTS update_user_alerts_timestamp
  BEFORE UPDATE ON user_alerts
  BEGIN
    UPDATE user_alerts SET updated_at = datetime('now') WHERE id = NEW.id;
  END;

CREATE TRIGGER IF NOT EXISTS update_user_preferences_timestamp
  BEFORE UPDATE ON user_preferences
  BEGIN
    UPDATE user_preferences SET updated_at = datetime('now') WHERE id = NEW.id;
  END;

-- Add data integrity check for email format
CREATE TRIGGER IF NOT EXISTS validate_email_format
  BEFORE INSERT ON app_users
  WHEN NEW.email NOT LIKE '%@%.%'
  BEGIN
    SELECT RAISE(ABORT, 'Invalid email format');
  END;

CREATE TRIGGER IF NOT EXISTS validate_email_format_update
  BEFORE UPDATE ON app_users
  WHEN NEW.email NOT LIKE '%@%.%'
  BEGIN
    SELECT RAISE(ABORT, 'Invalid email format');
  END;
