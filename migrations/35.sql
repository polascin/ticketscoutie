
-- Add additional UK teams from other leagues for comprehensive coverage
INSERT INTO teams (name, league_id, stadium, city, is_active) VALUES
-- Championship teams (league_id 2)
('Leicester City', 2, 'King Power Stadium', 'Leicester', 1),
('Leeds United', 2, 'Elland Road', 'Leeds', 1),
('Burnley', 2, 'Turf Moor', 'Burnley', 1),
('Sheffield United', 2, 'Bramall Lane', 'Sheffield', 1),
('Cardiff City', 2, 'Cardiff City Stadium', 'Cardiff', 1),

-- Scottish Premiership teams (league_id 8)
('Celtic', 8, 'Celtic Park', 'Glasgow', 1),
('Rangers', 8, 'Ibrox Stadium', 'Glasgow', 1),
('Hearts', 8, 'Tynecastle Park', 'Edinburgh', 1),
('Hibernian', 8, 'Easter Road', 'Edinburgh', 1),
('Aberdeen', 8, 'Pittodrie Stadium', 'Aberdeen', 1);

-- Add some international club matches for variety
INSERT INTO matches (home_team_id, away_team_id, league_id, match_date, venue, is_high_demand, status) VALUES
-- Championship matches
(11, 12, 2, datetime('now', '+8 days'), 'King Power Stadium', 0, 'scheduled'),
(13, 14, 2, datetime('now', '+15 days'), 'Turf Moor', 0, 'scheduled'),
(15, 11, 2, datetime('now', '+22 days'), 'Cardiff City Stadium', 0, 'scheduled'),

-- Scottish Premiership matches  
(16, 17, 8, datetime('now', '+9 days'), 'Celtic Park', 1, 'scheduled'),
(18, 19, 8, datetime('now', '+16 days'), 'Tynecastle Park', 0, 'scheduled'),
(20, 16, 8, datetime('now', '+23 days'), 'Pittodrie Stadium', 0, 'scheduled');
