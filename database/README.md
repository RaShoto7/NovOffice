# NovOffice Database

Ce dossier contient les migrations et seeds de la base de données PostgreSQL pour NovOffice.

## Structure

```
database/
├── migrations/       # Scripts de migration SQL
│   └── 001_initial_schema.sql
└── seeds/           # Données de test/démo
    └── demo_data.sql
```

## Installation de la Base de Données

### 1. Installation de PostgreSQL

**Sur Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
```

**Sur macOS (Homebrew):**
```bash
brew install postgresql
brew services start postgresql
```

### 2. Création de la Base de Données

```bash
# Se connecter à PostgreSQL
sudo -u postgres psql

# Créer la base de données et l'utilisateur
CREATE DATABASE novoffice;
CREATE USER novoffice_user WITH ENCRYPTED PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE novoffice TO novoffice_user;

# Sortir
\q
```

### 3. Appliquer les Migrations

```bash
# Depuis la racine du projet
psql -U novoffice_user -d novoffice -f database/migrations/001_initial_schema.sql
```

### 4. Charger les Données de Démo (Optionnel)

```bash
psql -U novoffice_user -d novoffice -f database/seeds/demo_data.sql
```

## Configuration VPS (Scaleway/OVH)

### Sécurisation de PostgreSQL

1. **Modifier pg_hba.conf** pour autoriser uniquement les connexions locales
2. **Configurer le firewall** pour limiter l'accès au port 5432
3. **Utiliser des mots de passe forts**
4. **Activer SSL/TLS** pour les connexions

### Backup Automatique

```bash
# Créer un script de backup
#!/bin/bash
BACKUP_DIR="/var/backups/novoffice"
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U novoffice_user novoffice > $BACKUP_DIR/novoffice_$DATE.sql
```

## Commandes Utiles

```bash
# Se connecter à la base de données
psql -U novoffice_user -d novoffice

# Lister les tables
\dt

# Voir le schéma d'une table
\d tasks

# Exécuter une requête
SELECT * FROM tasks;

# Sortir
\q
```

## Maintenance

### Optimisation des Performances

```sql
-- Analyser les requêtes lentes
EXPLAIN ANALYZE SELECT * FROM tasks WHERE user_id = 'xxx';

-- Vacuum pour récupérer l'espace
VACUUM ANALYZE;

-- Reindexer
REINDEX DATABASE novoffice;
```

### Monitoring

- Utiliser `pg_stat_statements` pour surveiller les requêtes
- Configurer des alertes pour l'utilisation du disque
- Monitorer les connexions actives

## Souveraineté des Données

Cette base de données est conçue pour être hébergée en France/Europe :
- ✅ Scaleway (France)
- ✅ OVH (France)
- ✅ Hetzner (Allemagne)

Éviter les hébergeurs américains pour respecter le RGPD et la souveraineté numérique européenne.
