
-- Add indexes for commonly queried fields to improve query performance
CREATE INDEX IF NOT EXISTS idx_matches_date ON matches(match_date);
CREATE INDEX IF NOT EXISTS idx_matches_league_date ON matches(league_id, match_date);
CREATE INDEX IF NOT EXISTS idx_matches_teams ON matches(home_team_id, away_team_id);
CREATE INDEX IF NOT EXISTS idx_matches_high_demand ON matches(is_high_demand, match_date);

CREATE INDEX IF NOT EXISTS idx_user_alerts_user ON user_alerts(user_id, is_active);
CREATE INDEX IF NOT EXISTS idx_user_alerts_team ON user_alerts(team_id, is_active);
CREATE INDEX IF NOT EXISTS idx_user_alerts_league ON user_alerts(league_id, is_active);

CREATE INDEX IF NOT EXISTS idx_price_tracking_match ON price_tracking(match_id, platform_name);
CREATE INDEX IF NOT EXISTS idx_price_tracking_checked ON price_tracking(last_checked_at);

CREATE INDEX IF NOT EXISTS idx_teams_league ON teams(league_id, is_active);
CREATE INDEX IF NOT EXISTS idx_teams_active ON teams(is_active);

CREATE INDEX IF NOT EXISTS idx_user_preferences_user ON user_preferences(user_id);
CREATE INDEX IF NOT EXISTS idx_user_role_assignments_user ON user_role_assignments(user_id, is_active);

CREATE INDEX IF NOT EXISTS idx_alert_notifications_user ON alert_notifications(user_id, is_read);
CREATE INDEX IF NOT EXISTS idx_notification_delivery_user ON notification_delivery_log(user_id, delivery_status);

CREATE INDEX IF NOT EXISTS idx_payment_notifications_status ON payment_notifications(status, created_at);
CREATE INDEX IF NOT EXISTS idx_user_plan_payments_user ON user_plan_payments(user_id, payment_status);
