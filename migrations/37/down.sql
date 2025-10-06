
-- Remove triggers
DROP TRIGGER IF EXISTS validate_match_date_future;
DROP TRIGGER IF EXISTS validate_price_positive;
DROP TRIGGER IF EXISTS validate_alert_threshold_positive;
DROP TRIGGER IF EXISTS update_matches_timestamp;
DROP TRIGGER IF EXISTS update_user_alerts_timestamp;
DROP TRIGGER IF EXISTS update_user_preferences_timestamp;
DROP TRIGGER IF EXISTS validate_email_format;
DROP TRIGGER IF EXISTS validate_email_format_update;

-- Remove new indexes
DROP INDEX IF EXISTS idx_cache_entries_key_expires;
DROP INDEX IF EXISTS idx_matches_venue;
DROP INDEX IF EXISTS idx_price_tracking_currency;
DROP INDEX IF EXISTS idx_user_preferences_email_verified;
DROP INDEX IF EXISTS idx_user_preferences_sms_verified;
DROP INDEX IF EXISTS idx_system_metrics_value;
DROP INDEX IF EXISTS idx_api_usage_response_status;
DROP INDEX IF EXISTS idx_api_usage_response_time;
DROP INDEX IF EXISTS idx_alert_notifications_type;
DROP INDEX IF EXISTS idx_password_security_action_success;
DROP INDEX IF EXISTS idx_user_activity_ip;
DROP INDEX IF EXISTS idx_matches_composite;
DROP INDEX IF EXISTS idx_user_alerts_composite;
DROP INDEX IF EXISTS idx_price_tracking_composite;
DROP INDEX IF EXISTS idx_user_role_assignments_composite;
