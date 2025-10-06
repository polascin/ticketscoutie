
-- Add table to track user legal agreement acceptances
CREATE TABLE user_legal_agreements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  agreement_type TEXT NOT NULL, -- 'terms', 'disclaimer', 'data_processing', 'cookie_policy'
  version TEXT DEFAULT '1.0',
  accepted_at DATETIME NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Add index for efficient querying
CREATE INDEX idx_user_legal_agreements_user_type ON user_legal_agreements(user_id, agreement_type);

-- Add table for tracking password security audit trail
CREATE TABLE password_security_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  action_type TEXT NOT NULL, -- 'password_created', 'password_changed', 'login_attempt', 'login_success', 'login_failed'
  ip_address TEXT,
  user_agent TEXT,
  success BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Add index for security monitoring
CREATE INDEX idx_password_security_log_user_action ON password_security_log(user_id, action_type, created_at);
