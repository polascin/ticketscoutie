
-- Clear existing roles and assignments
DELETE FROM user_role_assignments;
DELETE FROM user_roles;

-- Insert new role system: customer, agent, admin, scraper
INSERT INTO user_roles (id, name, description, permissions) VALUES 
(1, 'customer', 'Standard customer with basic access', 'CREATE_ALERTS,MANAGE_PREFERENCES,VIEW_MATCHES'),
(2, 'agent', 'Customer service agent with extended access', 'CREATE_ALERTS,MANAGE_PREFERENCES,VIEW_MATCHES,MANAGE_CONTENT,VIEW_ANALYTICS'),
(3, 'admin', 'Full system administrator', 'ALL'),
(4, 'scraper', 'Automated scraper service account', 'MANAGE_MATCHES,MANAGE_CONTENT');
