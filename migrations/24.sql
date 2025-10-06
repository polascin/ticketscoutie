
-- Create pending role assignment for walter.csolle@gmail.com to become admin
-- This will be automatically activated when they sign in
INSERT INTO pending_role_assignments (email, role_id, assigned_by, notes, created_at, updated_at)
VALUES ('walter.csolle@gmail.com', 1, 'system', 'Admin role assigned via manual request', datetime('now'), datetime('now'));
