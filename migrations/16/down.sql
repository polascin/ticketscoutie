
-- Remove the pending role assignment
DELETE FROM pending_role_assignments WHERE email = 'walter.csoelle@gmail.com';

-- Drop the pending role assignments table
DROP TABLE IF EXISTS pending_role_assignments;

-- Remove the Admin role (only if no users are assigned to it)
DELETE FROM user_roles WHERE id = 1 AND name = 'Admin' AND NOT EXISTS (
  SELECT 1 FROM user_role_assignments WHERE role_id = 1
);
