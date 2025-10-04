
-- Remove indexes
DROP INDEX idx_stripe_webhook_events_processed;
DROP INDEX idx_stripe_webhook_events_stripe_id;

-- Drop table
DROP TABLE stripe_webhook_events;
