
-- Remove indexes in reverse order
DROP INDEX IF EXISTS idx_user_plan_payments_user;
DROP INDEX IF EXISTS idx_payment_notifications_status;
DROP INDEX IF EXISTS idx_notification_delivery_user;
DROP INDEX IF EXISTS idx_alert_notifications_user;
DROP INDEX IF EXISTS idx_user_role_assignments_user;
DROP INDEX IF EXISTS idx_user_preferences_user;
DROP INDEX IF EXISTS idx_teams_active;
DROP INDEX IF EXISTS idx_teams_league;
DROP INDEX IF EXISTS idx_price_tracking_checked;
DROP INDEX IF EXISTS idx_price_tracking_match;
DROP INDEX IF EXISTS idx_user_alerts_league;
DROP INDEX IF EXISTS idx_user_alerts_team;
DROP INDEX IF EXISTS idx_user_alerts_user;
DROP INDEX IF EXISTS idx_matches_high_demand;
DROP INDEX IF EXISTS idx_matches_teams;
DROP INDEX IF EXISTS idx_matches_league_date;
DROP INDEX IF EXISTS idx_matches_date;
