
INSERT INTO leagues (name, country, logo_url, is_active) VALUES 
('Premier League', 'England', 'https://logos-world.net/wp-content/uploads/2020/06/Premier-League-Logo.png', 1),
('Championship', 'England', 'https://logos-world.net/wp-content/uploads/2020/06/EFL-Championship-Logo.png', 1),
('La Liga', 'Spain', 'https://logoeps.com/wp-content/uploads/2013/03/la-liga-vector-logo.png', 1),
('Bundesliga', 'Germany', 'https://logoeps.com/wp-content/uploads/2013/03/bundesliga-vector-logo.png', 1),
('Serie A', 'Italy', 'https://logoeps.com/wp-content/uploads/2013/03/serie-a-vector-logo.png', 1),
('Ligue 1', 'France', 'https://logoeps.com/wp-content/uploads/2013/03/ligue-1-vector-logo.png', 1);

INSERT INTO teams (name, league_id, logo_url, stadium, city, is_active) VALUES 
-- Premier League teams
('Manchester United', 1, 'https://logos-world.net/wp-content/uploads/2020/06/Manchester-United-Logo.png', 'Old Trafford', 'Manchester', 1),
('Manchester City', 1, 'https://logos-world.net/wp-content/uploads/2020/06/Manchester-City-Logo.png', 'Etihad Stadium', 'Manchester', 1),
('Liverpool', 1, 'https://logos-world.net/wp-content/uploads/2020/06/Liverpool-Logo.png', 'Anfield', 'Liverpool', 1),
('Arsenal', 1, 'https://logos-world.net/wp-content/uploads/2020/06/Arsenal-Logo.png', 'Emirates Stadium', 'London', 1),
('Chelsea', 1, 'https://logos-world.net/wp-content/uploads/2020/06/Chelsea-Logo.png', 'Stamford Bridge', 'London', 1),
('Tottenham', 1, 'https://logos-world.net/wp-content/uploads/2020/06/Tottenham-Logo.png', 'Tottenham Hotspur Stadium', 'London', 1),
-- La Liga teams
('Real Madrid', 3, 'https://logos-world.net/wp-content/uploads/2020/06/Real-Madrid-Logo.png', 'Santiago Bernabéu', 'Madrid', 1),
('Barcelona', 3, 'https://logos-world.net/wp-content/uploads/2020/06/Barcelona-Logo.png', 'Camp Nou', 'Barcelona', 1),
('Atletico Madrid', 3, 'https://logos-world.net/wp-content/uploads/2020/06/Atletico-Madrid-Logo.png', 'Wanda Metropolitano', 'Madrid', 1),
-- Bundesliga teams
('Bayern Munich', 4, 'https://logos-world.net/wp-content/uploads/2020/06/Bayern-Munich-Logo.png', 'Allianz Arena', 'Munich', 1),
('Borussia Dortmund', 4, 'https://logos-world.net/wp-content/uploads/2020/06/Borussia-Dortmund-Logo.png', 'Signal Iduna Park', 'Dortmund', 1);

INSERT INTO matches (home_team_id, away_team_id, league_id, match_date, venue, ticket_url, official_platform, is_high_demand) VALUES
-- Premier League matches
(1, 2, 1, '2025-10-05 15:00:00', 'Old Trafford', 'https://www.manutd.com/tickets', 'Manchester United Official', 1),
(3, 4, 1, '2025-10-12 17:30:00', 'Anfield', 'https://www.liverpoolfc.com/tickets', 'Liverpool FC Official', 1),
(5, 6, 1, '2025-10-19 16:30:00', 'Stamford Bridge', 'https://www.chelseafc.com/tickets', 'Chelsea FC Official', 0),
(4, 1, 1, '2025-10-26 14:00:00', 'Emirates Stadium', 'https://www.arsenal.com/tickets', 'Arsenal Official', 1),
-- La Liga matches
(7, 8, 3, '2025-10-28 21:00:00', 'Santiago Bernabéu', 'https://www.realmadrid.com/tickets', 'Real Madrid Official', 1),
(8, 9, 3, '2025-11-02 16:15:00', 'Camp Nou', 'https://www.fcbarcelona.com/tickets', 'FC Barcelona Official', 1),
-- Bundesliga matches
(10, 11, 4, '2025-10-30 18:30:00', 'Allianz Arena', 'https://fcbayern.com/tickets', 'FC Bayern Official', 0),
(11, 10, 4, '2025-11-08 15:30:00', 'Signal Iduna Park', 'https://www.bvb.de/tickets', 'BVB Official', 1);
