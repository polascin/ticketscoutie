
-- Remove the corrected team data
DELETE FROM teams WHERE name IN (
  'Manchester United', 'Manchester City', 'Liverpool', 'Arsenal', 
  'Chelsea', 'Tottenham Hotspur', 'Newcastle United', 
  'Brighton & Hove Albion', 'Aston Villa', 'West Ham United'
);
