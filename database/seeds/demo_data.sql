-- NovOffice Demo Data
-- This script creates demo users and tasks for testing purposes
-- Password for demo user: demo123

-- Insert demo user
-- Password: demo123 (hashed with bcrypt)
INSERT INTO users (id, email, password, name) VALUES
('550e8400-e29b-41d4-a716-446655440000',
 'user@novoffice.fr',
 '$2b$10$YourHashedPasswordHere',
 'Demo User')
ON CONFLICT (email) DO NOTHING;

-- Insert demo tasks
INSERT INTO tasks (user_id, title, description, status, priority, due_date) VALUES
('550e8400-e29b-41d4-a716-446655440000',
 'Bienvenue sur NovOffice',
 'Explorez les fonctionnalités de NovTasks - votre gestionnaire de tâches intelligent',
 'todo',
 'high',
 CURRENT_TIMESTAMP + INTERVAL '7 days'),

('550e8400-e29b-41d4-a716-446655440000',
 'Créer votre première tâche',
 'Cliquez sur "Nouvelle Tâche" pour commencer',
 'inProgress',
 'medium',
 CURRENT_TIMESTAMP + INTERVAL '3 days'),

('550e8400-e29b-41d4-a716-446655440000',
 'Personnaliser vos préférences',
 'Configurez votre profil et vos paramètres',
 'todo',
 'low',
 CURRENT_TIMESTAMP + INTERVAL '14 days'),

('550e8400-e29b-41d4-a716-446655440000',
 'Tâche terminée exemple',
 'Cette tâche montre comment une tâche complétée apparaît',
 'completed',
 'medium',
 CURRENT_TIMESTAMP - INTERVAL '2 days')
ON CONFLICT DO NOTHING;
