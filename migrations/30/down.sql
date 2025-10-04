
-- Remove platform tracking tables
DROP INDEX IF EXISTS idx_platforms_status;
DROP INDEX IF EXISTS idx_platforms_priority;
DROP INDEX IF EXISTS idx_platforms_last_checked;
DROP INDEX IF EXISTS idx_availability_match;
DROP INDEX IF EXISTS idx_availability_platform;
DROP INDEX IF EXISTS idx_availability_status;
DROP INDEX IF EXISTS idx_availability_checked;
DROP INDEX IF EXISTS idx_search_user;
DROP INDEX IF EXISTS idx_search_query;
DROP INDEX IF EXISTS idx_search_created;

DROP TABLE IF EXISTS user_search_history;
DROP TABLE IF EXISTS match_availability_history;
DROP TABLE IF EXISTS ticket_platforms;
