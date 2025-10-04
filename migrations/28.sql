
-- Add missing indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_matches_date ON matches(match_date);
CREATE INDEX IF NOT EXISTS idx_matches_home_team ON matches(home_team_id);
CREATE INDEX IF NOT EXISTS idx_matches_away_team ON matches(away_team_id);
CREATE INDEX IF NOT EXISTS idx_matches_league ON matches(league_id);
CREATE INDEX IF NOT EXISTS idx_matches_high_demand ON matches(is_high_demand);
CREATE INDEX IF NOT EXISTS idx_matches_status ON matches(status);

CREATE INDEX IF NOT EXISTS idx_teams_league ON teams(league_id);
CREATE INDEX IF NOT EXISTS idx_teams_active ON teams(is_active);
CREATE INDEX IF NOT EXISTS idx_teams_name ON teams(name);

CREATE INDEX IF NOT EXISTS idx_leagues_active ON leagues(is_active);
CREATE INDEX IF NOT EXISTS idx_leagues_country ON leagues(country);

CREATE INDEX IF NOT EXISTS idx_user_alerts_user ON user_alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_user_alerts_team ON user_alerts(team_id);
CREATE INDEX IF NOT EXISTS idx_user_alerts_league ON user_alerts(league_id);
CREATE INDEX IF NOT EXISTS idx_user_alerts_active ON user_alerts(is_active);
CREATE INDEX IF NOT EXISTS idx_user_alerts_type ON user_alerts(alert_type);

CREATE INDEX IF NOT EXISTS idx_price_tracking_match ON price_tracking(match_id);
CREATE INDEX IF NOT EXISTS idx_price_tracking_platform ON price_tracking(platform_name);
CREATE INDEX IF NOT EXISTS idx_price_tracking_checked ON price_tracking(last_checked_at);

CREATE INDEX IF NOT EXISTS idx_alert_notifications_user ON alert_notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_alert_notifications_match ON alert_notifications(match_id);
CREATE INDEX IF NOT EXISTS idx_alert_notifications_read ON alert_notifications(is_read);
CREATE INDEX IF NOT EXISTS idx_alert_notifications_sent ON alert_notifications(sent_at);

CREATE INDEX IF NOT EXISTS idx_user_role_assignments_user ON user_role_assignments(user_id);
CREATE INDEX IF NOT EXISTS idx_user_role_assignments_role ON user_role_assignments(role_id);
CREATE INDEX IF NOT EXISTS idx_user_role_assignments_active ON user_role_assignments(is_active);

CREATE INDEX IF NOT EXISTS idx_user_preferences_user ON user_preferences(user_id);
CREATE INDEX IF NOT EXISTS idx_user_preferences_plan ON user_preferences(current_plan);
CREATE INDEX IF NOT EXISTS idx_user_preferences_phone_verified ON user_preferences(phone_verified);

CREATE INDEX IF NOT EXISTS idx_user_plan_payments_user ON user_plan_payments(user_id);
CREATE INDEX IF NOT EXISTS idx_user_plan_payments_status ON user_plan_payments(payment_status);
CREATE INDEX IF NOT EXISTS idx_user_plan_payments_expires ON user_plan_payments(expires_at);

CREATE INDEX IF NOT EXISTS idx_email_verifications_token ON email_verifications(verification_token);
CREATE INDEX IF NOT EXISTS idx_email_verifications_user ON email_verifications(user_id);
CREATE INDEX IF NOT EXISTS idx_email_verifications_verified ON email_verifications(is_verified);

CREATE INDEX IF NOT EXISTS idx_phone_verifications_user ON user_phone_verifications(user_id);
CREATE INDEX IF NOT EXISTS idx_phone_verifications_phone ON user_phone_verifications(phone_number);
CREATE INDEX IF NOT EXISTS idx_phone_verifications_verified ON user_phone_verifications(is_verified);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_token ON user_sessions(session_token);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON user_sessions(expires_at);

-- Composite indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_matches_date_league ON matches(match_date, league_id);
CREATE INDEX IF NOT EXISTS idx_matches_date_demand ON matches(match_date, is_high_demand);
CREATE INDEX IF NOT EXISTS idx_user_alerts_user_active ON user_alerts(user_id, is_active);
CREATE INDEX IF NOT EXISTS idx_notifications_user_read ON alert_notifications(user_id, is_read);
