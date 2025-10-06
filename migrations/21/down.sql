
-- Remove more European teams
DELETE FROM teams WHERE name IN (
  'Paris Saint-Germain', 'Olympique Marseille', 'Olympique Lyonnais', 'AS Monaco', 'OGC Nice', 'Lille OSC',
  'Ajax', 'PSV Eindhoven', 'Feyenoord', 'AZ Alkmaar',
  'FC Porto', 'Benfica', 'Sporting CP',
  'Celtic', 'Rangers', 'Aberdeen',
  'Club Brugge', 'Anderlecht', 'Genk',
  'Leicester City', 'Leeds United', 'Norwich City', 'West Bromwich Albion', 'Middlesbrough', 'Cardiff City'
);
