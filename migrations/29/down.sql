
-- Remove analytics tables
DROP INDEX IF EXISTS idx_activity_log_user;
DROP INDEX IF EXISTS idx_activity_log_type;
DROP INDEX IF EXISTS idx_activity_log_created;
DROP INDEX IF EXISTS idx_system_metrics_name;
DROP INDEX IF EXISTS idx_system_metrics_recorded;
DROP INDEX IF EXISTS idx_api_usage_endpoint;
DROP INDEX IF EXISTS idx_api_usage_user;
DROP INDEX IF EXISTS idx_api_usage_created;
DROP INDEX IF EXISTS idx_data_quality_table;
DROP INDEX IF EXISTS idx_data_quality_status;

DROP TABLE IF EXISTS data_quality_checks;
DROP TABLE IF EXISTS api_usage_log;
DROP TABLE IF EXISTS system_metrics;
DROP TABLE IF EXISTS user_activity_log;
