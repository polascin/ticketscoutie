
-- Fix apostrophe issues in team names and venues by using proper SQL escaping
-- Insert some Premier League teams with corrected syntax
INSERT INTO teams (name, league_id, stadium, city, is_active) VALUES
('Manchester United', 1, 'Old Trafford', 'Manchester', 1),
('Manchester City', 1, 'Etihad Stadium', 'Manchester', 1),
('Liverpool', 1, 'Anfield', 'Liverpool', 1),
('Arsenal', 1, 'Emirates Stadium', 'London', 1),
('Chelsea', 1, 'Stamford Bridge', 'London', 1),
('Tottenham Hotspur', 1, 'Tottenham Hotspur Stadium', 'London', 1),
('Newcastle United', 1, 'St. James'' Park', 'Newcastle', 1),
('Brighton & Hove Albion', 1, 'Amex Stadium', 'Brighton', 1),
('Aston Villa', 1, 'Villa Park', 'Birmingham', 1),
('West Ham United', 1, 'London Stadium', 'London', 1);
