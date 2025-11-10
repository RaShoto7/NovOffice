# Guidelines UI/UX - NovOffice

## Philosophie Design

NovOffice adopte un design **moderne, minimaliste et épuré**, inspiré des meilleurs standards Apple et Google, tout en conservant son identité propre.

### Principes Fondamentaux

1. **Minimalisme** : Chaque élément a une raison d'être
2. **Clarté** : L'interface guide naturellement l'utilisateur
3. **Cohérence** : Patterns réutilisés à travers l'application
4. **Performance** : Animations fluides à 60fps
5. **Accessibilité** : Utilisable par tous

## Palette de Couleurs

### Couleurs Primaires

```css
/* Primary (Indigo/Blue) */
--primary-50: #f0f4ff
--primary-100: #e0e9ff
--primary-200: #c7d7fe
--primary-300: #a5bbfc
--primary-400: #8095f8
--primary-500: #6366f1  /* Main brand color */
--primary-600: #4f46e5
--primary-700: #4338ca
--primary-800: #3730a3
--primary-900: #312e81
```

### Couleurs Secondaires

```css
/* Secondary (Purple) */
--secondary-50: #faf5ff
--secondary-100: #f3e8ff
--secondary-200: #e9d5ff
--secondary-300: #d8b4fe
--secondary-400: #c084fc
--secondary-500: #a855f7
--secondary-600: #9333ea  /* Accent color */
--secondary-700: #7e22ce
--secondary-800: #6b21a8
--secondary-900: #581c87
```

### Couleurs Neutres

```css
/* Grays */
--gray-50: #f9fafb
--gray-100: #f3f4f6
--gray-200: #e5e7eb
--gray-300: #d1d5db
--gray-400: #9ca3af
--gray-500: #6b7280
--gray-600: #4b5563
--gray-700: #374151
--gray-800: #1f2937
--gray-900: #111827
```

### Couleurs Sémantiques

```css
/* Success */
--success: #10b981

/* Warning */
--warning: #f59e0b

/* Error */
--error: #ef4444

/* Info */
--info: #3b82f6
```

## Typographie

### Police

**Inter** - Police moderne et lisible

```css
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

### Échelle Typographique

```css
/* Headings */
h1: 2.5rem (40px) - Bold - Line height 1.2
h2: 2rem (32px) - Bold - Line height 1.3
h3: 1.5rem (24px) - Semibold - Line height 1.4
h4: 1.25rem (20px) - Semibold - Line height 1.5

/* Body */
body: 1rem (16px) - Regular - Line height 1.5
small: 0.875rem (14px) - Regular - Line height 1.4
xs: 0.75rem (12px) - Regular - Line height 1.3
```

### Poids de Police

```css
Light: 300
Regular: 400
Medium: 500
Semibold: 600
Bold: 700
```

## Spacing & Grid

### Échelle d'Espacement

Basé sur 4px (0.25rem)

```
0.25rem → 4px
0.5rem  → 8px
0.75rem → 12px
1rem    → 16px
1.5rem  → 24px
2rem    → 32px
3rem    → 48px
4rem    → 64px
```

### Grid Layout

```css
/* Container max-width */
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

## Composants UI

### Boutons

#### Primary Button

```tsx
<button className="btn btn-primary">
  Action Primaire
</button>
```

Propriétés :
- Background : Gradient primary-600 → primary-700
- Text : Blanc
- Padding : 0.75rem 1.5rem (12px 24px)
- Border radius : 1rem (16px)
- Shadow : Soft shadow
- Hover : Lift effect + darker gradient
- Active : Scale 0.95

#### Secondary Button

```tsx
<button className="btn btn-secondary">
  Action Secondaire
</button>
```

Propriétés :
- Background : Blanc
- Border : 1px gray-200
- Text : gray-700
- Hover : bg-gray-50

### Cards

```tsx
<div className="card">
  {/* Content */}
</div>
```

Propriétés :
- Background : white/80 avec backdrop-blur
- Border radius : 1.5rem (24px)
- Shadow : Large soft shadow
- Border : 1px white/20
- Padding : 1.5rem (24px)
- Hover : Lift effect

### Inputs

```tsx
<input className="input" type="text" placeholder="Enter text..." />
```

Propriétés :
- Background : white/50 avec backdrop-blur
- Border : 1px gray-200
- Border radius : 0.75rem (12px)
- Padding : 0.75rem 1rem
- Focus : Ring primary-500

## Animations

### Transitions

```css
/* Standard transition */
transition: all 200ms ease-out;

/* Fast transition */
transition: all 150ms ease-out;

/* Slow transition */
transition: all 300ms ease-out;
```

### Animations Prédéfinies

#### Fade In

```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

#### Slide Up

```css
@keyframes slideUp {
  from {
    transform: translateY(10px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
```

#### Scale

```css
/* Hover effect */
hover:scale-105

/* Active effect */
active:scale-95
```

### Framer Motion Variants

```tsx
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
}

<motion.div variants={fadeIn}>
  Content
</motion.div>
```

## Iconographie

### Bibliothèque : Lucide React

```tsx
import { Check, X, Menu, Search } from 'lucide-react'

<Check className="w-5 h-5" />
```

### Tailles Standard

```
Small: w-4 h-4 (16px)
Medium: w-5 h-5 (20px)
Large: w-6 h-6 (24px)
XLarge: w-8 h-8 (32px)
```

## Layouts

### Page Layout

```tsx
<div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
  <Sidebar />
  <main className="flex-1 p-8">
    <Container>
      {/* Page content */}
    </Container>
  </main>
</div>
```

### Card Grid

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <Card />
  <Card />
  <Card />
</div>
```

## Responsive Design

### Breakpoints

```css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
2xl: 1536px /* Extra large desktop */
```

### Mobile-First Approach

```tsx
{/* Mobile: Stack vertically */}
{/* Tablet+: 2 columns */}
{/* Desktop+: 3 columns */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
```

## Accessibilité

### Principes

1. **Contrast Ratio** : Minimum 4.5:1 pour le texte
2. **Focus States** : Toujours visible
3. **ARIA Labels** : Pour les éléments interactifs
4. **Keyboard Navigation** : Tous les éléments accessibles
5. **Screen Reader** : Support complet

### Exemples

```tsx
{/* Button avec ARIA */}
<button aria-label="Close modal" onClick={onClose}>
  <X className="w-5 h-5" />
</button>

{/* Input avec label */}
<label htmlFor="email" className="sr-only">Email</label>
<input id="email" type="email" />

{/* Focus visible */}
<button className="focus:outline-none focus:ring-2 focus:ring-primary-500">
  Click me
</button>
```

## Dark Mode (Future)

Prévoir le support du dark mode :

```css
/* Light mode (default) */
bg-white text-gray-900

/* Dark mode */
dark:bg-gray-900 dark:text-white
```

## États UI

### Loading

```tsx
<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600" />
```

### Empty State

```tsx
<div className="text-center py-12">
  <Icon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
  <h3 className="text-lg font-semibold text-gray-900">No items</h3>
  <p className="text-gray-500">Get started by creating a new item</p>
</div>
```

### Error State

```tsx
<div className="p-4 bg-red-50 border border-red-200 rounded-xl">
  <p className="text-red-600">Error message here</p>
</div>
```

## Best Practices

### DO ✅

- Utiliser les composants prédéfinis (btn, card, input)
- Respecter l'échelle d'espacement (multiples de 4px)
- Utiliser les couleurs de la palette
- Animations subtiles et rapides
- Mobile-first design
- Tester l'accessibilité

### DON'T ❌

- Créer de nouveaux styles inline
- Utiliser des couleurs hors palette
- Animations trop longues (>300ms)
- Ignorer les états responsive
- Oublier les focus states
- Surcharger l'interface

## Checklist Design

Avant de finaliser un composant :

- [ ] Responsive (mobile, tablet, desktop)
- [ ] Hover states
- [ ] Focus states
- [ ] Loading states
- [ ] Error states
- [ ] Accessibilité (ARIA, contrast)
- [ ] Animations fluides
- [ ] Cohérent avec le design system

## Ressources

- **Figma** : [Design System](https://figma.com/novoffice)
- **Storybook** : (À venir) Composants documentés
- **Tailwind Docs** : https://tailwindcss.com/docs

---

**Note** : Ces guidelines évoluent avec le projet. Proposez des améliorations via [GitHub Discussions](https://github.com/RaShoto7/NovOffice/discussions).
