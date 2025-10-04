
-- Add some upcoming matches for demonstration with corrected venue names
INSERT INTO matches (home_team_id, away_team_id, league_id, match_date, venue, is_high_demand) VALUES
(1, 2, 1, datetime('now', '+7 days'), 'Old Trafford', 1),
(3, 4, 1, datetime('now', '+10 days'), 'Anfield', 1),
(5, 6, 1, datetime('now', '+14 days'), 'Stamford Bridge', 0),
(7, 8, 1, datetime('now', '+21 days'), 'St. James'' Park', 0),
(9, 10, 1, datetime('now', '+28 days'), 'Villa Park', 0),
(2, 3, 1, datetime('now', '+35 days'), 'Etihad Stadium', 1),
(4, 5, 1, datetime('now', '+42 days'), 'Emirates Stadium', 0),
(6, 7, 1, datetime('now', '+49 days'), 'Tottenham Hotspur Stadium', 0),
(8, 9, 1, datetime('now', '+56 days'), 'Amex Stadium', 0),
(10, 1, 1, datetime('now', '+63 days'), 'London Stadium', 0);

-- Add some price tracking data for the matches
INSERT INTO price_tracking (match_id, platform_name, price, currency, ticket_type, availability_status, last_checked_at) VALUES
(1, 'Ticketmaster', 85.00, 'GBP', 'Standard', 'available', datetime('now', '-1 hour')),
(1, 'StubHub', 120.00, 'GBP', 'Standard', 'available', datetime('now', '-30 minutes')),
(1, 'Official Club Website', 75.00, 'GBP', 'Standard', 'sold_out', datetime('now', '-15 minutes')),
(2, 'Ticketmaster', 95.00, 'GBP', 'Standard', 'available', datetime('now', '-2 hours')),
(2, 'Viagogo', 150.00, 'GBP', 'Premium', 'available', datetime('now', '-45 minutes')),
(3, 'Official Club Website', 70.00, 'GBP', 'Standard', 'available', datetime('now', '-20 minutes')),
(4, 'Twickets', 60.00, 'GBP', 'Standard', 'available', datetime('now', '-1 hour')),
(5, 'LiveFootballTickets', 55.00, 'GBP', 'Standard', 'limited', datetime('now', '-30 minutes'));
