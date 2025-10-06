
-- Insert sample leagues
INSERT INTO leagues (name, country, logo_url) VALUES 
('Premier League', 'England', 'https://logos.footyheadlines.com/pl.png'),
('La Liga', 'Spain', 'https://logos.footyheadlines.com/laliga.png'),
('Bundesliga', 'Germany', 'https://logos.footyheadlines.com/bundesliga.png'),
('Serie A', 'Italy', 'https://logos.footyheadlines.com/seriea.png'),
('Ligue 1', 'France', 'https://logos.footyheadlines.com/ligue1.png');

-- Insert sample teams
INSERT INTO teams (name, league_id, logo_url, stadium, city) VALUES 
('Manchester United', 1, 'https://logos.footyheadlines.com/mufc.png', 'Old Trafford', 'Manchester'),
('Arsenal', 1, 'https://logos.footyheadlines.com/arsenal.png', 'Emirates Stadium', 'London'),
('Liverpool', 1, 'https://logos.footyheadlines.com/liverpool.png', 'Anfield', 'Liverpool'),
('Chelsea', 1, 'https://logos.footyheadlines.com/chelsea.png', 'Stamford Bridge', 'London'),
('Manchester City', 1, 'https://logos.footyheadlines.com/mcfc.png', 'Etihad Stadium', 'Manchester'),
('Real Madrid', 2, 'https://logos.footyheadlines.com/realmadrid.png', 'Santiago Bernabéu', 'Madrid'),
('Barcelona', 2, 'https://logos.footyheadlines.com/barcelona.png', 'Camp Nou', 'Barcelona'),
('Bayern Munich', 3, 'https://logos.footyheadlines.com/bayern.png', 'Allianz Arena', 'Munich'),
('Borussia Dortmund', 3, 'https://logos.footyheadlines.com/bvb.png', 'Signal Iduna Park', 'Dortmund');

-- Insert sample matches
INSERT INTO matches (home_team_id, away_team_id, league_id, match_date, venue, ticket_url, official_platform, is_high_demand) VALUES 
(1, 2, 1, datetime('now', '+7 days'), 'Old Trafford', 'https://www.manutd.com/tickets', 'Manchester United Official', 1),
(3, 4, 1, datetime('now', '+14 days'), 'Anfield', 'https://www.liverpoolfc.com/tickets', 'Liverpool FC Official', 1),
(5, 1, 1, datetime('now', '+21 days'), 'Etihad Stadium', 'https://www.mancity.com/tickets', 'Manchester City Official', 0),
(6, 7, 2, datetime('now', '+10 days'), 'Santiago Bernabéu', 'https://www.realmadrid.com/tickets', 'Real Madrid Official', 1),
(8, 9, 3, datetime('now', '+17 days'), 'Allianz Arena', 'https://fcbayern.com/tickets', 'FC Bayern Official', 1),
(2, 5, 1, datetime('now', '+3 days'), 'Emirates Stadium', 'https://www.arsenal.com/tickets', 'Arsenal Official', 0);

-- Insert sample price tracking data
INSERT INTO price_tracking (match_id, platform_name, price, currency, ticket_type, availability_status, last_checked_at) VALUES 
(1, 'Manchester United Official', 85.00, 'GBP', 'Category 3', 'Available', datetime('now', '-1 hour')),
(1, 'StubHub', 120.00, 'GBP', 'Category 2', 'Limited', datetime('now', '-30 minutes')),
(1, 'Viagogo', 95.00, 'GBP', 'Category 3', 'Available', datetime('now', '-45 minutes')),
(2, 'Liverpool FC Official', 75.00, 'GBP', 'Category 4', 'Available', datetime('now', '-2 hours')),
(2, 'StubHub', 140.00, 'GBP', 'Category 1', 'Limited', datetime('now', '-1 hour')),
(4, 'Real Madrid Official', 90.00, 'EUR', 'Category 3', 'Available', datetime('now', '-3 hours')),
(4, 'StubHub', 180.00, 'EUR', 'Category 1', 'Sold Out', datetime('now', '-1 hour')),
(5, 'FC Bayern Official', 65.00, 'EUR', 'Category 4', 'Available', datetime('now', '-4 hours'));

-- Insert sample alert notifications
INSERT INTO alert_notifications (user_id, match_id, alert_type, message, sent_at) VALUES 
('user_123', 1, 'availability', 'Tickets are now available for Manchester United vs Arsenal!', datetime('now', '-2 hours')),
('user_123', 2, 'price_drop', 'Price dropped for Liverpool vs Chelsea - now starting from £75!', datetime('now', '-1 day')),
('user_123', 4, 'last_chance', 'Only 24 hours left to buy tickets for Real Madrid vs Barcelona!', datetime('now', '-6 hours'));
