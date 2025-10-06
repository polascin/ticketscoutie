
ALTER TABLE user_preferences ADD COLUMN auto_registration_enabled BOOLEAN DEFAULT 0;
ALTER TABLE user_preferences ADD COLUMN auto_purchase_enabled BOOLEAN DEFAULT 0;
ALTER TABLE user_preferences ADD COLUMN max_ticket_price REAL;
ALTER TABLE user_preferences ADD COLUMN preferred_seating_sections TEXT;
ALTER TABLE user_preferences ADD COLUMN purchase_confirmation_required BOOLEAN DEFAULT 1;
