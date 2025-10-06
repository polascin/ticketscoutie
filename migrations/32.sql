
-- Optimise existing tables by adding missing constraints and improving data types
-- Update matches table to ensure data integrity
UPDATE matches SET status = 'scheduled' WHERE status IS NULL OR status = '';

-- Clean up any invalid price data
UPDATE price_tracking SET price = 0 WHERE price < 0;
UPDATE user_preferences SET budget_limit = NULL WHERE budget_limit < 0;
UPDATE user_alerts SET price_threshold = NULL WHERE price_threshold < 0;

-- Add better data organisation
CREATE TABLE cache_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cache_key TEXT NOT NULL UNIQUE,
  cache_value TEXT NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_cache_key ON cache_entries(cache_key);
CREATE INDEX idx_cache_expires ON cache_entries(expires_at);

-- Add configuration table for system settings
CREATE TABLE system_configuration (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  config_key TEXT NOT NULL UNIQUE,
  config_value TEXT NOT NULL,
  config_type TEXT DEFAULT 'string',
  description TEXT,
  is_public BOOLEAN DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO system_configuration (config_key, config_value, config_type, description, is_public) VALUES
('app_name', 'TicketScoutie', 'string', 'Application name', 1),
('app_version', '1.0.0', 'string', 'Current application version', 1),
('max_alerts_free', '0', 'integer', 'Maximum alerts for free plan', 0),
('max_alerts_basic', '3', 'integer', 'Maximum alerts for basic plan', 0),
('max_alerts_pro', '999', 'integer', 'Maximum alerts for pro plan (unlimited)', 0),
('max_alerts_premium', '999', 'integer', 'Maximum alerts for premium plan (unlimited)', 0),
('price_check_interval_minutes', '30', 'integer', 'How often to check prices in minutes', 0),
('notification_cooldown_hours', '1', 'integer', 'Minimum hours between notifications for same alert', 0),
('trial_duration_days', '7', 'integer', 'Trial period duration in days', 0),
('maintenance_mode', 'false', 'boolean', 'Whether app is in maintenance mode', 0);

CREATE INDEX idx_config_key ON system_configuration(config_key);
CREATE INDEX idx_config_public ON system_configuration(is_public);
