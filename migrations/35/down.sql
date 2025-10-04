
-- Remove additional teams and matches
DELETE FROM matches WHERE league_id IN (2, 8);
DELETE FROM teams WHERE league_id IN (2, 8);
