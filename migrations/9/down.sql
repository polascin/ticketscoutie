
ALTER TABLE user_preferences DROP COLUMN phone_verified;
DROP INDEX idx_user_phone_verifications_phone;
DROP INDEX idx_user_phone_verifications_user_id;
DROP TABLE user_phone_verifications;
