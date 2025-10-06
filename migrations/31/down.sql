
-- Remove maintenance tables
DROP INDEX IF EXISTS idx_maintenance_log_type;
DROP INDEX IF EXISTS idx_maintenance_log_created;
DROP INDEX IF EXISTS idx_validation_rules_table;
DROP INDEX IF EXISTS idx_validation_rules_active;

DROP TABLE IF EXISTS data_validation_rules;
DROP TABLE IF EXISTS maintenance_log;
