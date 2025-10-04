
-- Improve ticket platform tracking and availability
CREATE TABLE ticket_platforms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  website_url TEXT NOT NULL,
  api_endpoint TEXT,
  scraping_enabled BOOLEAN DEFAULT 0,
  priority_level INTEGER DEFAULT 5,
  last_checked_at DATETIME,
  status TEXT DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE match_availability_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id INTEGER NOT NULL,
  platform_id INTEGER NOT NULL,
  availability_status TEXT NOT NULL,
  ticket_count INTEGER DEFAULT 0,
  min_price REAL,
  max_price REAL,
  checked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_search_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  search_query TEXT NOT NULL,
  search_type TEXT DEFAULT 'general',
  results_count INTEGER DEFAULT 0,
  clicked_match_id INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes for new tables
CREATE INDEX idx_platforms_status ON ticket_platforms(status);
CREATE INDEX idx_platforms_priority ON ticket_platforms(priority_level);
CREATE INDEX idx_platforms_last_checked ON ticket_platforms(last_checked_at);

CREATE INDEX idx_availability_match ON match_availability_history(match_id);
CREATE INDEX idx_availability_platform ON match_availability_history(platform_id);
CREATE INDEX idx_availability_status ON match_availability_history(availability_status);
CREATE INDEX idx_availability_checked ON match_availability_history(checked_at);

CREATE INDEX idx_search_user ON user_search_history(user_id);
CREATE INDEX idx_search_query ON user_search_history(search_query);
CREATE INDEX idx_search_created ON user_search_history(created_at);
