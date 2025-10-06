
-- Remove optimisation tables
DROP INDEX IF EXISTS idx_cache_key;
DROP INDEX IF EXISTS idx_cache_expires;
DROP INDEX IF EXISTS idx_config_key;
DROP INDEX IF EXISTS idx_config_public;

DROP TABLE IF EXISTS system_configuration;
DROP TABLE IF EXISTS cache_entries;
