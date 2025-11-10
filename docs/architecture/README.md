# Architecture NovOffice

## Vue d'ensemble

NovOffice utilise une architecture moderne en trois couches (three-tier) :

```
┌─────────────────────────────────────────────┐
│           Frontend (React)                  │
│   - UI Components (Tailwind CSS)            │
│   - State Management (Zustand)              │
│   - Client-side Routing                     │
└──────────────────┬──────────────────────────┘
                   │ HTTP/REST API
                   │
┌──────────────────▼──────────────────────────┐
│        Backend (Node.js/Express)            │
│   - REST API Endpoints                      │
│   - Business Logic                          │
│   - Authentication (JWT)                    │
│   - Validation & Security                   │
└──────────────────┬──────────────────────────┘
                   │ SQL Queries
                   │
┌──────────────────▼──────────────────────────┐
│          Database (PostgreSQL)              │
│   - Persistent Storage                      │
│   - Relational Data Model                   │
│   - Transactions & ACID                     │
└─────────────────────────────────────────────┘
```

## Frontend Architecture

### Technologies

- **React 18** : Framework UI avec hooks
- **TypeScript** : Typage statique
- **Vite** : Build tool moderne et rapide
- **Tailwind CSS** : Utility-first CSS
- **Zustand** : State management léger
- **React Router** : Routing client-side

### Structure des Dossiers

```
frontend/src/
├── components/      # Composants UI réutilisables
│   ├── Layout.tsx
│   └── ...
├── pages/           # Pages/Routes de l'app
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   └── TasksPage.tsx
├── stores/          # State management (Zustand)
│   ├── authStore.ts
│   └── taskStore.ts
├── services/        # API calls et services
│   └── api.ts
├── hooks/           # Custom React hooks
│   └── useAuth.ts
├── utils/           # Fonctions utilitaires
│   └── helpers.ts
├── i18n/            # Internationalisation
│   ├── config.ts
│   └── locales/
└── styles/          # Styles globaux
    └── index.css
```

### Flux de Données

```
User Action → Component → Store (Zustand) → API Call → Backend
                ↑                                           ↓
                └───────────── Response ←────────────────────┘
```

### State Management

NovOffice utilise **Zustand** pour la gestion d'état :

- **authStore** : État d'authentification (user, token)
- **taskStore** : État des tâches (tasks, loading, error)

Avantages de Zustand :
- Léger (~1KB)
- Simple à utiliser
- Pas de boilerplate
- Supporte le middleware (persist)

## Backend Architecture

### Technologies

- **Node.js** : Runtime JavaScript
- **Express** : Framework web minimaliste
- **TypeScript** : Typage statique
- **PostgreSQL** : Base de données relationnelle
- **JWT** : Authentification token-based

### Structure des Dossiers

```
backend/src/
├── server.ts           # Point d'entrée
├── config/             # Configuration
│   ├── database.ts
│   └── logger.ts
├── controllers/        # Logique métier
│   ├── auth.controller.ts
│   └── task.controller.ts
├── models/             # Modèles de données
│   ├── User.model.ts
│   └── Task.model.ts
├── routes/             # Routes API
│   ├── auth.routes.ts
│   └── task.routes.ts
├── middleware/         # Middleware Express
│   ├── auth.middleware.ts
│   └── errorHandler.ts
└── utils/              # Utilitaires
    └── validators.ts
```

### API Architecture (REST)

```
/api
├── /auth
│   ├── POST /register    # Créer un compte
│   ├── POST /login       # Se connecter
│   └── GET  /profile     # Obtenir le profil (protected)
└── /tasks
    ├── GET    /          # Liste des tâches (protected)
    ├── POST   /          # Créer une tâche (protected)
    ├── GET    /:id       # Obtenir une tâche (protected)
    ├── PUT    /:id       # Modifier une tâche (protected)
    └── DELETE /:id       # Supprimer une tâche (protected)
```

### Middleware Pipeline

```
Request
  ↓
CORS + Helmet (Security)
  ↓
Rate Limiting
  ↓
Body Parser (JSON)
  ↓
Authentication (JWT) [if protected route]
  ↓
Route Handler (Controller)
  ↓
Error Handler
  ↓
Response
```

## Database Architecture

### Schema

```sql
users
├── id (UUID, PK)
├── email (VARCHAR, UNIQUE)
├── password (VARCHAR, hashed)
├── name (VARCHAR)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)

tasks
├── id (UUID, PK)
├── user_id (UUID, FK → users.id)
├── title (VARCHAR)
├── description (TEXT)
├── status (ENUM: todo|inProgress|completed)
├── priority (ENUM: low|medium|high)
├── due_date (TIMESTAMP)
├── tags (TEXT[])
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)
```

### Indexes

```sql
-- Performance optimization
users: email (UNIQUE)
tasks: user_id, status, priority, due_date, created_at
```

### Relations

```
users (1) ←──── (N) tasks
```

## Security Architecture

### Authentication Flow

```
1. User registers → Password hashed (bcrypt) → Stored in DB
2. User logs in → Credentials validated → JWT generated
3. JWT stored in client → Sent with each request (Authorization header)
4. Backend validates JWT → Extracts user info → Grants access
```

### Security Layers

1. **HTTPS** : Chiffrement transport (à configurer sur VPS)
2. **Helmet** : HTTP headers sécurisés
3. **CORS** : Contrôle des origines autorisées
4. **Rate Limiting** : Protection contre brute force
5. **JWT** : Authentication stateless
6. **Bcrypt** : Hash de mots de passe (salt rounds: 10)
7. **Input Validation** : Validation des entrées utilisateur
8. **SQL Injection Protection** : Parameterized queries
9. **XSS Protection** : React sanitize automatiquement

## Deployment Architecture

### Development

```
localhost:3000 (Frontend Vite Dev Server)
       ↓
localhost:5000 (Backend Express Server)
       ↓
localhost:5432 (PostgreSQL)
```

### Production

```
                   ┌─────────────┐
                   │   Cloudflare│
                   │     (CDN)   │
                   └──────┬──────┘
                          │
                   ┌──────▼──────┐
                   │    Nginx    │
                   │   (Reverse  │
                   │    Proxy)   │
                   └──────┬──────┘
                          │
         ┌────────────────┴────────────────┐
         │                                  │
    ┌────▼─────┐                    ┌──────▼────┐
    │ Frontend │                    │  Backend  │
    │  (Build) │                    │ (Node.js) │
    │  Static  │                    │  Process  │
    └──────────┘                    └──────┬────┘
                                           │
                                    ┌──────▼────┐
                                    │PostgreSQL │
                                    │ (Database)│
                                    └───────────┘
```

## Scalability Considerations

### Horizontal Scaling

Pour gérer plus d'utilisateurs :

1. **Load Balancer** : Nginx/HAProxy
2. **Multiple Backend Instances** : PM2 cluster mode
3. **Database Replication** : PostgreSQL primary/replica
4. **Redis Cache** : Session storage + cache
5. **CDN** : Cloudflare pour assets statiques

### Future Enhancements

- **WebSockets** : Real-time collaboration
- **Message Queue** : RabbitMQ/Redis pour tâches async
- **Microservices** : Séparer les modules (Tasks, Calendar, Docs)
- **Kubernetes** : Container orchestration
- **Elasticsearch** : Recherche full-text

## Monitoring & Logging

### Logging

- **Winston** : Structured logging
- **Log Levels** : error, warn, info, debug
- **Log Files** :
  - `logs/error.log` : Erreurs uniquement
  - `logs/combined.log` : Tous les logs

### Monitoring (À implémenter)

- **Prometheus** : Metrics collection
- **Grafana** : Dashboards
- **Sentry** : Error tracking
- **Uptime Kuma** : Uptime monitoring

## Performance Optimizations

### Frontend

- **Code Splitting** : React.lazy() + Suspense
- **Tree Shaking** : Vite optimisation
- **Image Optimization** : WebP format
- **Lazy Loading** : Images et composants
- **Memoization** : React.memo, useMemo

### Backend

- **Database Indexes** : Optimiser les queries
- **Connection Pooling** : pg Pool (max: 20)
- **Query Optimization** : EXPLAIN ANALYZE
- **Caching** : Redis (future)
- **Compression** : Gzip responses

### Database

- **Indexes** : Sur colonnes fréquemment queried
- **Vacuum** : Maintenance régulière
- **Prepared Statements** : Query plan caching
- **Partitioning** : Pour très grandes tables (future)

## Testing Strategy

### Frontend Tests

- **Unit Tests** : Vitest
- **Component Tests** : React Testing Library
- **E2E Tests** : Playwright (future)

### Backend Tests

- **Unit Tests** : Vitest
- **Integration Tests** : Supertest
- **API Tests** : Postman/Newman

### CI/CD

- **GitHub Actions** : Automated testing
- **Pre-commit Hooks** : Lint + format
- **Code Coverage** : Minimum 80% target

---

**Note** : Cette architecture est conçue pour être évolutive et maintenable. Pour des questions ou suggestions, consultez les [discussions GitHub](https://github.com/RaShoto7/NovOffice/discussions).
