
-- Remove all leagues added in this migration
DELETE FROM leagues WHERE name IN (
  'Premier League', 'Championship', 'League One', 'League Two', 'National League',
  'FA Cup', 'Carabao Cup', 'Champions League', 'Europa League', 'Europa Conference League',
  'La Liga', 'La Liga 2', 'Serie A', 'Serie B', 'Bundesliga', 'Bundesliga 2',
  'Ligue 1', 'Ligue 2', 'Eredivisie', 'Primeira Liga', 'Belgian Pro League',
  'Scottish Premiership', 'Women''s Super League', 'Women''s Champions League',
  'UEFA Nations League', 'World Cup Qualifiers', 'Liga MX', 'MLS', 'International Friendlies'
);
