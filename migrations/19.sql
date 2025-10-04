
-- Insert Premier League teams
INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Manchester United', l.id, 'https://logos.sportingnews.com/manchester-united.png', 'Old Trafford', 'Manchester', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Manchester City', l.id, 'https://logos.sportingnews.com/manchester-city.png', 'Etihad Stadium', 'Manchester', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Liverpool', l.id, 'https://logos.sportingnews.com/liverpool.png', 'Anfield', 'Liverpool', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Arsenal', l.id, 'https://logos.sportingnews.com/arsenal.png', 'Emirates Stadium', 'London', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Chelsea', l.id, 'https://logos.sportingnews.com/chelsea.png', 'Stamford Bridge', 'London', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Tottenham Hotspur', l.id, 'https://logos.sportingnews.com/tottenham.png', 'Tottenham Hotspur Stadium', 'London', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Newcastle United', l.id, 'https://logos.sportingnews.com/newcastle.png', 'St. James'' Park', 'Newcastle', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'West Ham United', l.id, 'https://logos.sportingnews.com/west-ham.png', 'London Stadium', 'London', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Brighton & Hove Albion', l.id, 'https://logos.sportingnews.com/brighton.png', 'Amex Stadium', 'Brighton', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Aston Villa', l.id, 'https://logos.sportingnews.com/aston-villa.png', 'Villa Park', 'Birmingham', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Crystal Palace', l.id, 'https://logos.sportingnews.com/crystal-palace.png', 'Selhurst Park', 'London', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Fulham', l.id, 'https://logos.sportingnews.com/fulham.png', 'Craven Cottage', 'London', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Brentford', l.id, 'https://logos.sportingnews.com/brentford.png', 'Gtech Community Stadium', 'London', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Wolverhampton Wanderers', l.id, 'https://logos.sportingnews.com/wolves.png', 'Molineux Stadium', 'Wolverhampton', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Everton', l.id, 'https://logos.sportingnews.com/everton.png', 'Goodison Park', 'Liverpool', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Nottingham Forest', l.id, 'https://logos.sportingnews.com/nottingham-forest.png', 'City Ground', 'Nottingham', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'AFC Bournemouth', l.id, 'https://logos.sportingnews.com/bournemouth.png', 'Vitality Stadium', 'Bournemouth', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Sheffield United', l.id, 'https://logos.sportingnews.com/sheffield-united.png', 'Bramall Lane', 'Sheffield', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Burnley', l.id, 'https://logos.sportingnews.com/burnley.png', 'Turf Moor', 'Burnley', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Luton Town', l.id, 'https://logos.sportingnews.com/luton.png', 'Kenilworth Road', 'Luton', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Premier League';
