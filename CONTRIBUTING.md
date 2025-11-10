# 🤝 Guide de Contribution - NovOffice

Merci de votre intérêt pour contribuer à NovOffice ! Ce document vous guidera à travers le processus de contribution.

## 📋 Table des Matières

- [Code de Conduite](#code-de-conduite)
- [Comment Contribuer](#comment-contribuer)
- [Standards de Code](#standards-de-code)
- [Workflow Git](#workflow-git)
- [Pull Requests](#pull-requests)
- [Reporting de Bugs](#reporting-de-bugs)
- [Suggestions de Fonctionnalités](#suggestions-de-fonctionnalités)

## 🤗 Code de Conduite

### Notre Engagement

Nous nous engageons à faire de la participation à notre projet une expérience sans harcèlement pour tous, indépendamment de :
- L'âge
- La taille corporelle
- Le handicap
- L'ethnicité
- L'identité et l'expression de genre
- Le niveau d'expérience
- La nationalité
- L'apparence personnelle
- La race
- La religion
- L'identité et l'orientation sexuelle

### Nos Standards

**Comportements encouragés :**
- Utiliser un langage accueillant et inclusif
- Respecter les points de vue et expériences différents
- Accepter gracieusement les critiques constructives
- Se concentrer sur ce qui est le mieux pour la communauté
- Montrer de l'empathie envers les autres membres

**Comportements inacceptables :**
- Langage ou imagerie sexualisé(e)
- Trolling, insultes ou commentaires désobligeants
- Harcèlement public ou privé
- Publication d'informations privées sans permission
- Autre comportement inapproprié dans un cadre professionnel

## 🚀 Comment Contribuer

### 1. Fork et Clone

```bash
# Fork le repository via GitHub UI
# Puis clone votre fork
git clone https://github.com/VOTRE-USERNAME/NovOffice.git
cd NovOffice

# Ajouter le remote upstream
git remote add upstream https://github.com/RaShoto7/NovOffice.git
```

### 2. Créer une Branche

```bash
# Synchroniser avec upstream
git fetch upstream
git checkout main
git merge upstream/main

# Créer une nouvelle branche
git checkout -b feature/ma-super-feature
# ou
git checkout -b fix/correction-bug
```

### 3. Développer

- Faites vos modifications
- Ajoutez des tests si nécessaire
- Assurez-vous que tous les tests passent
- Respectez les standards de code

### 4. Commit

```bash
# Ajouter vos fichiers
git add .

# Commit avec un message descriptif
git commit -m "feat: ajouter fonctionnalité de filtrage des tâches"
```

### Convention de Commit

Nous utilisons la convention [Conventional Commits](https://www.conventionalcommits.org/) :

```
type(scope?): description courte

[corps optionnel]

[footer optionnel]
```

**Types :**
- `feat`: Nouvelle fonctionnalité
- `fix`: Correction de bug
- `docs`: Documentation uniquement
- `style`: Formatage (pas de changement de code)
- `refactor`: Refactoring
- `test`: Ajout ou modification de tests
- `chore`: Maintenance (dépendances, config, etc.)
- `perf`: Amélioration de performance

**Exemples :**
```bash
feat(tasks): ajouter filtrage par priorité
fix(auth): corriger la validation du token JWT
docs(readme): mettre à jour les instructions d'installation
style(frontend): formater les composants avec Prettier
refactor(backend): simplifier la logique du controller
test(tasks): ajouter tests unitaires pour TaskModel
chore(deps): mettre à jour les dépendances
perf(database): optimiser les requêtes de tâches
```

### 5. Push et Pull Request

```bash
# Push vers votre fork
git push origin feature/ma-super-feature

# Créer une Pull Request via GitHub UI
```

## 📏 Standards de Code

### TypeScript

- Utilisez TypeScript strict mode
- Définissez les types explicitement
- Évitez `any`, utilisez `unknown` si nécessaire
- Documentez les fonctions publiques avec JSDoc

```typescript
/**
 * Creates a new task
 * @param userId - The user ID
 * @param taskData - The task data
 * @returns The created task
 */
async function createTask(userId: string, taskData: TaskData): Promise<Task> {
  // Implementation
}
```

### Frontend (React)

- Utilisez les hooks fonctionnels (pas de class components)
- Un composant = un fichier
- Nommage PascalCase pour les composants
- Props typées avec TypeScript

```tsx
interface TaskCardProps {
  task: Task
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete }) => {
  // Component logic
}
```

### Backend (Node.js)

- Une responsabilité par fichier
- Utilisez les modules ES6
- Gestion d'erreurs avec try/catch
- Validez toutes les entrées utilisateur

```typescript
export const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Validate input
    // Process request
    // Return response
  } catch (error) {
    next(error)
  }
}
```

### CSS (Tailwind)

- Utilisez les classes utilitaires Tailwind
- Créez des composants réutilisables dans index.css
- Respectez le design system (couleurs, spacing, etc.)

```tsx
// ✅ Bon
<button className="btn btn-primary">
  Click me
</button>

// ❌ Éviter
<button style={{ backgroundColor: 'blue', padding: '10px' }}>
  Click me
</button>
```

## 🔄 Workflow Git

### Branches

- `main` - Production stable
- `develop` - Développement actif
- `feature/*` - Nouvelles fonctionnalités
- `fix/*` - Corrections de bugs
- `hotfix/*` - Corrections urgentes en production

### Synchronisation

```bash
# Avant de commencer à travailler
git fetch upstream
git checkout main
git merge upstream/main
git push origin main

# Mettre à jour votre branche feature
git checkout feature/ma-feature
git rebase main
```

## 📝 Pull Requests

### Checklist avant PR

- [ ] Le code compile sans erreurs
- [ ] Tous les tests passent
- [ ] Nouveaux tests ajoutés si nécessaire
- [ ] Documentation mise à jour
- [ ] Code formaté (lint + prettier)
- [ ] Pas de conflits avec main
- [ ] Commits squashés si nécessaire
- [ ] Description de PR complète

### Template de PR

```markdown
## Description
Brève description des changements

## Type de changement
- [ ] Bug fix
- [ ] Nouvelle fonctionnalité
- [ ] Breaking change
- [ ] Documentation

## Comment tester ?
1. Étapes pour tester
2. ...

## Screenshots (si applicable)
[Ajouter des screenshots]

## Checklist
- [ ] Tests ajoutés/mis à jour
- [ ] Documentation mise à jour
- [ ] Code formaté
```

## 🐛 Reporting de Bugs

### Avant de Créer une Issue

1. Vérifiez que le bug n'est pas déjà reporté
2. Testez avec la dernière version
3. Préparez un exemple reproductible

### Template de Bug Report

```markdown
**Description du bug**
Description claire et concise

**Comment reproduire**
1. Aller à '...'
2. Cliquer sur '...'
3. Voir l'erreur

**Comportement attendu**
Ce qui devrait se passer

**Screenshots**
Si applicable

**Environnement:**
 - OS: [e.g. Ubuntu 22.04]
 - Navigateur: [e.g. Chrome 120]
 - Version: [e.g. 0.1.0]

**Contexte additionnel**
Toute autre information pertinente
```

## 💡 Suggestions de Fonctionnalités

### Template de Feature Request

```markdown
**Problème résolu**
Description du problème que cette feature résoudrait

**Solution proposée**
Description de la solution

**Alternatives considérées**
Autres solutions envisagées

**Contexte additionnel**
Mockups, exemples, etc.
```

## 🎨 Guidelines UI/UX

Voir [docs/ui-guidelines/README.md](./docs/ui-guidelines/README.md) pour les guidelines détaillées de design.

### Principes

- **Minimalisme** : Interface épurée et claire
- **Consistance** : Réutiliser les composants existants
- **Accessibilité** : Support clavier, contrast, ARIA
- **Performance** : Animations fluides à 60fps
- **Responsive** : Mobile-first design

## 🧪 Tests

### Frontend

```bash
cd frontend
npm test              # Run tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

### Backend

```bash
cd backend
npm test              # Run tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

## 📖 Documentation

### Documenter votre Code

- Fonctions publiques : JSDoc complet
- Fonctions privées : Commentaires si logique complexe
- Composants React : Props typées + description
- API endpoints : OpenAPI/Swagger

### Mise à Jour de la Documentation

Si votre PR change :
- L'API : Mettre à jour `docs/api/`
- L'UI : Mettre à jour `docs/ui-guidelines/`
- L'architecture : Mettre à jour `docs/architecture/`

## 🌍 Internationalisation

### Ajouter des Traductions

```typescript
// frontend/src/i18n/locales/fr.json
{
  "tasks": {
    "newFeature": "Nouvelle fonctionnalité"
  }
}

// frontend/src/i18n/locales/en.json
{
  "tasks": {
    "newFeature": "New feature"
  }
}
```

## 🏆 Reconnaissance

Les contributeurs seront ajoutés dans :
- README.md (section Remerciements)
- CONTRIBUTORS.md
- Release notes

## 📞 Besoin d'Aide ?

- 💬 [Discussions GitHub](https://github.com/RaShoto7/NovOffice/discussions)
- 🐛 [Issues](https://github.com/RaShoto7/NovOffice/issues)
- 📧 Email : contribute@novoffice.example.com

---

**Merci de contribuer à NovOffice ! 🚀**

Ensemble, construisons la suite bureautique open source du futur.
