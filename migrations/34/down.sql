
-- Remove demo data
DELETE FROM price_tracking WHERE platform_name IN ('Ticketmaster', 'StubHub', 'Official Club Website', 'Viagogo', 'Twickets', 'LiveFootballTickets');
DELETE FROM matches WHERE venue IN ('Old Trafford', 'Anfield', 'Stamford Bridge', 'St. James'' Park', 'Villa Park', 'Etihad Stadium', 'Emirates Stadium', 'Tottenham Hotspur Stadium', 'Amex Stadium', 'London Stadium');
