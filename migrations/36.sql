
-- Add data cleanup and maintenance views for easier database management
-- These views help with monitoring and maintenance tasks

-- Create a view for expired user sessions that need cleanup
CREATE VIEW expired_sessions AS
SELECT id, user_id, session_token, expires_at, created_at
FROM user_sessions 
WHERE expires_at < datetime('now');

-- Create a view for expired verification codes
CREATE VIEW expired_verifications AS
SELECT id, user_id, phone_number, expires_at, created_at
FROM user_phone_verifications 
WHERE expires_at < datetime('now') AND is_verified = 0;

-- Create a view for inactive alerts (not notified in 30+ days)
CREATE VIEW stale_alerts AS
SELECT id, user_id, team_id, league_id, alert_type, last_notified_at, created_at
FROM user_alerts 
WHERE is_active = 1 
  AND (last_notified_at IS NULL OR last_notified_at < datetime('now', '-30 days'));

-- Create a view for matches that need price updates
CREATE VIEW matches_needing_price_updates AS
SELECT m.id, m.home_team_id, m.away_team_id, m.match_date, 
       COUNT(pt.id) as price_entries, 
       MAX(pt.last_checked_at) as last_price_check
FROM matches m
LEFT JOIN price_tracking pt ON m.id = pt.match_id
WHERE m.match_date > datetime('now')
GROUP BY m.id
HAVING last_price_check IS NULL OR last_price_check < datetime('now', '-6 hours');

-- Create a view for user activity summary
CREATE VIEW user_activity_summary AS
SELECT 
  up.user_id,
  up.current_plan,
  up.phone_verified,
  COUNT(ua.id) as total_alerts,
  COUNT(CASE WHEN ua.is_active = 1 THEN 1 END) as active_alerts,
  COUNT(an.id) as total_notifications,
  COUNT(CASE WHEN an.is_read = 0 THEN 1 END) as unread_notifications,
  MAX(an.sent_at) as last_notification_date
FROM user_preferences up
LEFT JOIN user_alerts ua ON up.user_id = ua.user_id
LEFT JOIN alert_notifications an ON up.user_id = an.user_id
GROUP BY up.user_id;
