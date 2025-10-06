
-- Add database maintenance and cleanup procedures
CREATE TABLE maintenance_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  operation_type TEXT NOT NULL,
  table_name TEXT,
  records_affected INTEGER DEFAULT 0,
  operation_details TEXT,
  execution_time_ms INTEGER,
  status TEXT DEFAULT 'completed',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Add data validation and integrity checks
CREATE TABLE data_validation_rules (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  table_name TEXT NOT NULL,
  column_name TEXT NOT NULL,
  validation_rule TEXT NOT NULL,
  error_message TEXT NOT NULL,
  is_active BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insert some basic validation rules
INSERT INTO data_validation_rules (table_name, column_name, validation_rule, error_message) VALUES
('matches', 'match_date', 'match_date >= datetime(''now'')', 'Match date cannot be in the past'),
('user_alerts', 'price_threshold', 'price_threshold > 0', 'Price threshold must be positive'),
('price_tracking', 'price', 'price >= 0', 'Price cannot be negative'),
('user_preferences', 'budget_limit', 'budget_limit >= 0 OR budget_limit IS NULL', 'Budget limit cannot be negative'),
('teams', 'name', 'length(trim(name)) > 0', 'Team name cannot be empty'),
('leagues', 'name', 'length(trim(name)) > 0', 'League name cannot be empty');

-- Add indexes for maintenance tables
CREATE INDEX idx_maintenance_log_type ON maintenance_log(operation_type);
CREATE INDEX idx_maintenance_log_created ON maintenance_log(created_at);
CREATE INDEX idx_validation_rules_table ON data_validation_rules(table_name);
CREATE INDEX idx_validation_rules_active ON data_validation_rules(is_active);
