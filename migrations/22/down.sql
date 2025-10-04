
-- Remove added columns from user_preferences
ALTER TABLE user_preferences DROP COLUMN current_plan;
ALTER TABLE user_preferences DROP COLUMN plan_expires_at;
ALTER TABLE user_preferences DROP COLUMN trial_started_at;
ALTER TABLE user_preferences DROP COLUMN trial_expires_at;
ALTER TABLE user_preferences DROP COLUMN monthly_alert_count;
ALTER TABLE user_preferences DROP COLUMN monthly_alert_reset_date;
ALTER TABLE user_preferences DROP COLUMN sms_notifications_enabled;
ALTER TABLE user_preferences DROP COLUMN email_notifications_enabled;
ALTER TABLE user_preferences DROP COLUMN advance_notification_hours;
ALTER TABLE user_preferences DROP COLUMN auto_purchase_max_price;
ALTER TABLE user_preferences DROP COLUMN auto_purchase_preferred_sections;
ALTER TABLE user_preferences DROP COLUMN auto_purchase_notification_method;

-- Drop created tables
DROP TABLE notification_delivery_log;
DROP TABLE auto_purchase_attempts;
DROP TABLE price_alert_history;
