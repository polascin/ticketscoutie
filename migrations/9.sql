
CREATE TABLE user_phone_verifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  verification_code TEXT NOT NULL,
  is_verified BOOLEAN DEFAULT 0,
  expires_at DATETIME NOT NULL,
  verified_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_user_phone_verifications_user_id ON user_phone_verifications(user_id);
CREATE INDEX idx_user_phone_verifications_phone ON user_phone_verifications(phone_number);

ALTER TABLE user_preferences ADD COLUMN phone_verified BOOLEAN DEFAULT 0;
