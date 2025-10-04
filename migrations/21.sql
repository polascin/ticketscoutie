
-- Insert more European teams (Ligue 1, Eredivisie, etc.)

-- Ligue 1 teams
INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Paris Saint-Germain', l.id, 'https://logos.sportingnews.com/psg.png', 'Parc des Princes', 'Paris', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Ligue 1';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Olympique Marseille', l.id, 'https://logos.sportingnews.com/marseille.png', 'Stade Vélodrome', 'Marseille', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Ligue 1';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Olympique Lyonnais', l.id, 'https://logos.sportingnews.com/lyon.png', 'Groupama Stadium', 'Lyon', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Ligue 1';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'AS Monaco', l.id, 'https://logos.sportingnews.com/monaco.png', 'Stade Louis II', 'Monaco', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Ligue 1';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'OGC Nice', l.id, 'https://logos.sportingnews.com/nice.png', 'Allianz Riviera', 'Nice', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Ligue 1';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Lille OSC', l.id, 'https://logos.sportingnews.com/lille.png', 'Stade Pierre-Mauroy', 'Lille', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Ligue 1';

-- Eredivisie teams
INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Ajax', l.id, 'https://logos.sportingnews.com/ajax.png', 'Johan Cruyff Arena', 'Amsterdam', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Eredivisie';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'PSV Eindhoven', l.id, 'https://logos.sportingnews.com/psv.png', 'Philips Stadion', 'Eindhoven', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Eredivisie';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Feyenoord', l.id, 'https://logos.sportingnews.com/feyenoord.png', 'Feijenoord Stadion', 'Rotterdam', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Eredivisie';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'AZ Alkmaar', l.id, 'https://logos.sportingnews.com/az-alkmaar.png', 'AFAS Stadion', 'Alkmaar', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Eredivisie';

-- Portuguese Liga teams
INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'FC Porto', l.id, 'https://logos.sportingnews.com/porto.png', 'Estádio do Dragão', 'Porto', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Primeira Liga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Benfica', l.id, 'https://logos.sportingnews.com/benfica.png', 'Estádio da Luz', 'Lisbon', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Primeira Liga';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Sporting CP', l.id, 'https://logos.sportingnews.com/sporting.png', 'Estádio José Alvalade', 'Lisbon', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Primeira Liga';

-- Scottish Premiership teams
INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Celtic', l.id, 'https://logos.sportingnews.com/celtic.png', 'Celtic Park', 'Glasgow', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Scottish Premiership';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Rangers', l.id, 'https://logos.sportingnews.com/rangers.png', 'Ibrox Stadium', 'Glasgow', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Scottish Premiership';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Aberdeen', l.id, 'https://logos.sportingnews.com/aberdeen.png', 'Pittodrie Stadium', 'Aberdeen', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Scottish Premiership';

-- Belgian Pro League teams
INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Club Brugge', l.id, 'https://logos.sportingnews.com/club-brugge.png', 'Jan Breydel Stadium', 'Bruges', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Belgian Pro League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Anderlecht', l.id, 'https://logos.sportingnews.com/anderlecht.png', 'Lotto Park', 'Brussels', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Belgian Pro League';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Genk', l.id, 'https://logos.sportingnews.com/genk.png', 'Cegeka Arena', 'Genk', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Belgian Pro League';

-- Championship teams (major ones)
INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Leicester City', l.id, 'https://logos.sportingnews.com/leicester.png', 'King Power Stadium', 'Leicester', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Championship';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Leeds United', l.id, 'https://logos.sportingnews.com/leeds.png', 'Elland Road', 'Leeds', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Championship';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Norwich City', l.id, 'https://logos.sportingnews.com/norwich.png', 'Carrow Road', 'Norwich', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Championship';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'West Bromwich Albion', l.id, 'https://logos.sportingnews.com/west-brom.png', 'The Hawthorns', 'West Bromwich', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Championship';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Middlesbrough', l.id, 'https://logos.sportingnews.com/middlesbrough.png', 'Riverside Stadium', 'Middlesbrough', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Championship';

INSERT OR IGNORE INTO teams (name, league_id, logo_url, stadium, city, is_active, created_at, updated_at) 
SELECT 'Cardiff City', l.id, 'https://logos.sportingnews.com/cardiff.png', 'Cardiff City Stadium', 'Cardiff', 1, datetime('now'), datetime('now')
FROM leagues l WHERE l.name = 'Championship';
