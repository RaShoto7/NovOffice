# 🚀 NovOffice

<div align="center">

![NovOffice Logo](https://via.placeholder.com/200x200/6366f1/ffffff?text=NovOffice)

**Suite bureautique moderne, souveraine et open source**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Made in Europe](https://img.shields.io/badge/Made%20in-Europe%20🇪🇺-blue)](https://github.com/RaShoto7/NovOffice)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61dafb)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933)](https://nodejs.org/)

[Démo](https://novoffice.example.com) • [Documentation](./docs) • [Contribuer](./CONTRIBUTING.md)

</div>

---

## 📖 À propos

**NovOffice** est une suite bureautique open source moderne, élégante et souveraine, conçue pour offrir une alternative européenne aux solutions propriétaires. Notre objectif est de créer un écosystème d'applications de productivité hébergées en Europe, respectant la souveraineté des données et les valeurs du RGPD.

### ✨ Valeurs Fondamentales

- 🇪🇺 **Souveraineté Numérique** : Hébergé en Europe (France/Allemagne)
- 🔓 **Open Source** : Code ouvert sous licence MIT
- 🎨 **Design Moderne** : Interface épurée inspirée des meilleurs standards UI/UX
- 🔒 **Sécurité** : Chiffrement, authentification JWT, respect du RGPD
- 🌍 **Multilingue** : Support FR/EN dès le départ
- 🚀 **Performance** : Léger, rapide et responsive
- 🧩 **Modulaire** : Architecture extensible et maintenable

## 🎯 Fonctionnalités MVP - NovTasks

La première application de l'écosystème est **NovTasks**, un gestionnaire de tâches intelligent :

- ✅ **Authentification sécurisée** (JWT)
- 📝 **CRUD complet** des tâches
- 🎯 **Priorités et statuts** (todo, en cours, terminé)
- 📅 **Dates d'échéance**
- 🏷️ **Tags et catégories**
- 🎨 **Interface moderne** avec animations fluides
- 📱 **Responsive** (mobile, tablette, desktop)
- 🌍 **Multilingue** (FR/EN)

## 🏗️ Architecture

```
NovOffice/
├── frontend/           # React + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── components/ # Composants UI réutilisables
│   │   ├── pages/      # Pages de l'application
│   │   ├── stores/     # State management (Zustand)
│   │   ├── services/   # API calls
│   │   ├── hooks/      # Custom React hooks
│   │   └── i18n/       # Internationalisation
│   └── package.json
│
├── backend/            # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── controllers/# Logique métier
│   │   ├── models/     # Modèles de données
│   │   ├── routes/     # Routes API REST
│   │   ├── middleware/ # Auth, validation, errors
│   │   ├── config/     # Configuration (DB, logger)
│   │   └── utils/      # Utilitaires
│   └── package.json
│
├── database/           # PostgreSQL
│   ├── migrations/     # Scripts de migration SQL
│   └── seeds/          # Données de test
│
├── docs/               # Documentation complète
│   ├── architecture/   # Documentation technique
│   ├── ui-guidelines/  # Guidelines UI/UX
│   └── api/            # Documentation API
│
├── scripts/            # Scripts de déploiement
│   ├── deploy-scaleway.sh
│   └── deploy-ovh.sh
│
└── .github/            # CI/CD workflows
    └── workflows/
```

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 20+
- PostgreSQL 15+
- npm ou pnpm

### Installation Locale

```bash
# Cloner le repository
git clone https://github.com/RaShoto7/NovOffice.git
cd NovOffice

# Installer toutes les dépendances
npm run install:all

# Configurer les variables d'environnement
cp backend/.env.example backend/.env
# Éditer backend/.env avec vos configurations

# Créer la base de données
psql -U postgres
CREATE DATABASE novoffice;
CREATE USER novoffice_user WITH ENCRYPTED PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE novoffice TO novoffice_user;
\q

# Appliquer les migrations
psql -U novoffice_user -d novoffice -f database/migrations/001_initial_schema.sql

# Charger les données de démo (optionnel)
psql -U novoffice_user -d novoffice -f database/seeds/demo_data.sql

# Lancer en mode développement (frontend + backend)
npm run dev
```

### Accès

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:5000
- **Health Check** : http://localhost:5000/health

### Identifiants de Démo

- Email : `user@novoffice.fr`
- Mot de passe : `demo123`

## 🛠️ Stack Technique

### Frontend
- **React 18** - UI Library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Vite** - Build tool
- **Zustand** - State management
- **React Router** - Routing
- **Framer Motion** - Animations
- **i18next** - Internationalisation
- **date-fns** - Date utilities
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **PostgreSQL** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Winston** - Logging
- **Helmet** - Security
- **Zod** - Validation

## 📚 Documentation

- [Architecture](./docs/architecture/README.md)
- [API Reference](./docs/api/README.md)
- [UI Guidelines](./docs/ui-guidelines/README.md)
- [Database Schema](./database/README.md)
- [Deployment](./docs/deployment/README.md)

## 🚀 Déploiement Production

### Hébergeurs Recommandés (Europe)

#### Scaleway (France 🇫🇷)
```bash
./scripts/deploy-scaleway.sh
```

#### OVH (France 🇫🇷)
```bash
./scripts/deploy-ovh.sh
```

#### Hetzner (Allemagne 🇩🇪)
```bash
./scripts/deploy-hetzner.sh
```

### Configuration VPS

Voir [docs/deployment/vps-setup.md](./docs/deployment/vps-setup.md) pour les instructions détaillées.

## 🧪 Tests

```bash
# Tests backend
cd backend && npm test

# Tests frontend
cd frontend && npm test

# Tous les tests
npm test
```

## 🤝 Contribuer

Les contributions sont les bienvenues ! Consultez [CONTRIBUTING.md](./CONTRIBUTING.md) pour les guidelines.

### Workflow de Contribution

1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commitez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push sur la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 🗺️ Roadmap

### Version 0.1.0 (MVP) ✅
- [x] Architecture de base
- [x] Authentification JWT
- [x] CRUD Tâches
- [x] UI moderne avec Tailwind
- [x] Multilingue FR/EN

### Version 0.2.0 (Q2 2025)
- [ ] Vue calendrier
- [ ] Notifications en temps réel
- [ ] Export PDF/CSV
- [ ] Dark mode
- [ ] Filtres avancés

### Version 0.3.0 (Q3 2025)
- [ ] Collaboration temps réel
- [ ] Partage de tâches
- [ ] API publique
- [ ] Applications mobiles (PWA)

### Version 1.0.0 (Q4 2025)
- [ ] NovCalendar (Calendrier)
- [ ] NovDocs (Documents collaboratifs)
- [ ] NovSheets (Tableur)
- [ ] Intégration IA (Mistral AI)

## 🌟 Modules Futurs

- **NovCalendar** - Calendrier intelligent
- **NovDocs** - Documents collaboratifs
- **NovSheets** - Tableur en ligne
- **NovSlides** - Présentations
- **NovMail** - Client email
- **NovDrive** - Stockage cloud

## 📄 Licence

Ce projet est sous licence MIT. Voir [LICENSE](./LICENSE) pour plus d'informations.

## 🙏 Remerciements

- Inspiré par les meilleurs standards UI/UX modernes
- Communauté open source européenne
- Tous les contributeurs

## 📞 Contact & Support

- **Website** : https://novoffice.example.com
- **Documentation** : https://docs.novoffice.example.com
- **Issues** : https://github.com/RaShoto7/NovOffice/issues
- **Discussions** : https://github.com/RaShoto7/NovOffice/discussions

---

<div align="center">

**Fabriqué avec ❤️ en Europe**

[⭐ Star sur GitHub](https://github.com/RaShoto7/NovOffice) • [🐦 Twitter](https://twitter.com/novoffice) • [💬 Discord](https://discord.gg/novoffice)

</div>