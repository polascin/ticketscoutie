
-- Remove all Premier League teams
DELETE FROM teams WHERE name IN (
  'Manchester United', 'Manchester City', 'Liverpool', 'Arsenal', 'Chelsea', 
  'Tottenham Hotspur', 'Newcastle United', 'West Ham United', 'Brighton & Hove Albion',
  'Aston Villa', 'Crystal Palace', 'Fulham', 'Brentford', 'Wolverhampton Wanderers',
  'Everton', 'Nottingham Forest', 'AFC Bournemouth', 'Sheffield United', 'Burnley', 'Luton Town'
);
