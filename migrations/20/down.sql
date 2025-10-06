
-- Remove major European teams
DELETE FROM teams WHERE name IN (
  'Real Madrid', 'FC Barcelona', 'Atlético Madrid', 'Sevilla', 'Real Sociedad', 'Valencia', 'Villarreal', 'Real Betis', 'Athletic Bilbao',
  'Juventus', 'AC Milan', 'Inter Milan', 'Napoli', 'AS Roma', 'Lazio', 'Atalanta', 'Fiorentina',
  'Bayern Munich', 'Borussia Dortmund', 'RB Leipzig', 'Bayer Leverkusen', 'Borussia Mönchengladbach', 'Eintracht Frankfurt', 'VfL Wolfsburg', 'FC Union Berlin'
);
