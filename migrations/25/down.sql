
-- Remove indexes
DROP INDEX idx_email_verifications_email;
DROP INDEX idx_email_verifications_user_id;
DROP INDEX idx_email_verifications_token;

-- Remove email_verified column from app_users
ALTER TABLE app_users DROP COLUMN email_verified;

-- Drop email verification table
DROP TABLE email_verifications;
