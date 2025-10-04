
-- Restore original roles
DELETE FROM user_role_assignments;
DELETE FROM user_roles;

INSERT INTO user_roles (id, name, description, permissions) VALUES 
(1, 'Admin', 'Full system access and user management', 'ALL'),
(2, 'Manager', 'Content management and limited user access', 'MANAGE_USERS,MANAGE_MATCHES,MANAGE_CONTENT,VIEW_ANALYTICS'),
(3, 'User', 'Standard user with basic permissions', 'CREATE_ALERTS,MANAGE_PREFERENCES,VIEW_MATCHES');
