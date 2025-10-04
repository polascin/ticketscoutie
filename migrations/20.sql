
-- Insert major European teams

-- La Liga teams
INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Real Madrid', l.id, 'https://logos.sportingnews.com/real-madrid.png', 'Santiago Bernabéu', 'Madrid', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'La Liga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'FC Barcelona', l.id, 'https://logos.sportingnews.com/barcelona.png', 'Camp Nou', 'Barcelona', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'La Liga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Atlético Madrid', l.id, 'https://logos.sportingnews.com/atletico-madrid.png', 'Wanda Metropolitano', 'Madrid', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'La Liga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Sevilla', l.id, 'https://logos.sportingnews.com/sevilla.png', 'Ramón Sánchez Pizjuán', 'Seville', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'La Liga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Real Sociedad', l.id, 'https://logos.sportingnews.com/real-sociedad.png', 'Reale Arena', 'San Sebastián', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'La Liga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Valencia', l.id, 'https://logos.sportingnews.com/valencia.png', 'Mestalla', 'Valencia', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'La Liga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Villarreal', l.id, 'https://logos.sportingnews.com/villarreal.png', 'Estadio de la Cerámica', 'Villarreal', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'La Liga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Real Betis', l.id, 'https://logos.sportingnews.com/betis.png', 'Benito Villamarín', 'Seville', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'La Liga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Athletic Bilbao', l.id, 'https://logos.sportingnews.com/athletic-bilbao.png', 'San Mamés', 'Bilbao', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'La Liga';

-- Serie A teams
INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Juventus', l.id, 'https://logos.sportingnews.com/juventus.png', 'Allianz Stadium', 'Turin', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Serie A';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'AC Milan', l.id, 'https://logos.sportingnews.com/ac-milan.png', 'San Siro', 'Milan', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Serie A';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Inter Milan', l.id, 'https://logos.sportingnews.com/inter-milan.png', 'San Siro', 'Milan', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Serie A';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Napoli', l.id, 'https://logos.sportingnews.com/napoli.png', 'Stadio Diego Armando Maradona', 'Naples', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Serie A';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'AS Roma', l.id, 'https://logos.sportingnews.com/roma.png', 'Stadio Olimpico', 'Rome', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Serie A';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Lazio', l.id, 'https://logos.sportingnews.com/lazio.png', 'Stadio Olimpico', 'Rome', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Serie A';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Atalanta', l.id, 'https://logos.sportingnews.com/atalanta.png', 'Gewiss Stadium', 'Bergamo', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Serie A';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Fiorentina', l.id, 'https://logos.sportingnews.com/fiorentina.png', 'Stadio Artemio Franchi', 'Florence', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Serie A';

-- Bundesliga teams
INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Bayern Munich', l.id, 'https://logos.sportingnews.com/bayern-munich.png', 'Allianz Arena', 'Munich', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Bundesliga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Borussia Dortmund', l.id, 'https://logos.sportingnews.com/dortmund.png', 'Signal Iduna Park', 'Dortmund', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Bundesliga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'RB Leipzig', l.id, 'https://logos.sportingnews.com/rb-leipzig.png', 'Red Bull Arena', 'Leipzig', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Bundesliga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Bayer Leverkusen', l.id, 'https://logos.sportingnews.com/bayer-leverkusen.png', 'BayArena', 'Leverkusen', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Bundesliga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Borussia Mönchengladbach', l.id, 'https://logos.sportingnews.com/monchengladbach.png', 'Borussia-Park', 'Mönchengladbach', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Bundesliga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Eintracht Frankfurt', l.id, 'https://logos.sportingnews.com/eintracht-frankfurt.png', 'Deutsche Bank Park', 'Frankfurt', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Bundesliga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'VfL Wolfsburg', l.id, 'https://logos.sportingnews.com/wolfsburg.png', 'Volkswagen Arena', 'Wolfsburg', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Bundesliga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'FC Union Berlin', l.id, 'https://logos.sportingnews.com/union-berlin.png', 'Stadion An der Alten Försterei', 'Berlin', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Bundesliga';
