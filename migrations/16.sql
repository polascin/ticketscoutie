
-- Create Admin role if it doesn't exist
INSERT OR IGNORE INTO user_roles (id, name, description, permissions, is_active, created_at, updated_at)
VALUES (1, 'Admin', 'Full system administrator with complete access to all features and user management', 'ALL', 1, datetime('now'), datetime('now'));

-- Create a pending role assignments table for users who haven't signed in yet
CREATE TABLE IF NOT EXISTS pending_role_assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  role_id INTEGER NOT NULL,
  assigned_by TEXT DEFAULT 'system',
  notes TEXT,
  is_processed BOOLEAN DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Add the pending admin role assignment for walter.csoelle@gmail.com
INSERT INTO pending_role_assignments (email, role_id, assigned_by, notes, updated_at)
VALUES ('walter.csoelle@gmail.com', 1, 'system', 'Admin user setup - will be activated when user first signs in', datetime('now'));
