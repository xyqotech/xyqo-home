# Plan d'implémentation : portfolio xyqo.ai

> **Pour les agents qui exécutent ce plan :** sous-compétence REQUISE : superpowers:subagent-driven-development (recommandé) ou superpowers:executing-plans, tâche par tâche. Les étapes sont des cases à cocher (`- [ ]`).

**Objectif :** transformer xyqo.ai en portfolio personnel bilingue (FR/EN) de Bassirou Diop. Il comprend un accueil, 5 études de cas et un site lui-même testé (Playwright, axe, Lighthouse, GitHub Actions).

**Architecture :**
- Next.js 14 (App Router), en génération statique, avec une racine `app/layout.tsx` transparente. `app/[locale]/` porte le portfolio (`fr`, `en`) et `app/contract-reader/` garde sa propre mise en page.
- Les contenus sont des objets TypeScript typés (`content/`). Un type commun impose la parité FR/EN.
- Un middleware ne traite que `/` et redirige selon `Accept-Language`.

**Stack :** Next.js 14.2.32, React 18, TypeScript 5, Tailwind 3. Pour les tests : Playwright 1.65.1 (tests unitaires et E2E), @axe-core/playwright 4.14.1, @lhci/cli 0.16.1. ESLint 8.57.1 + eslint-config-next 14.2.35. CI sur GitHub Actions.

**Spec :** `docs/superpowers/specs/2026-11-29-xyqo-portfolio-design.md`. À lire avant chaque tâche : les faits et chiffres viennent de là.

## Contraintes globales

- **Repo et branche :** `~/xyqo-home`, branche `feat/portfolio`, créée depuis `main`.
- **Node 22 pour toutes les commandes locales.** Préfixer chaque shell par `export PATH="$HOME/.nvm/versions/node/v22.23.2/bin:$PATH"` ; le Node par défaut de la machine est la v18, trop ancienne pour Playwright. En CI : `node-version: 22`.
- **Pas de montée de version de Next.js ni de React.**
- **Ne jamais faire `git add -A` ni `git add .`** : le dossier contient des restes non suivis (`apps/b2bShop` avec un `.env`, `node_modules/`). Toujours ajouter des chemins explicites.
- **Commits :** locaux sur `feat/portfolio`, avec ce pied de message :
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
  Aucun push ni PR sans l'accord explicite de Bassirou.
- **Contenus :** uniquement les faits de la spec (§4, §5) ; aucun chiffre inventé. Chaque chiffre de l'en-tête a une source.
- **Dépôts privés (`qa360`, `senbimo`, `ytosign`, `contract-reader`) :** jamais de lien GitHub, jamais l'expression « open source ».
- **Contact :** aucun numéro de téléphone ni adresse e-mail personnelle nulle part. E-mail publié : `support@xyqo.ai`.
- **Titre exact :** `Lead & Coach QA | SDET QA Architect | Reliability & Quality at Scale | DevOps Automation · CI/CD · Observability`.
- **Ordre des projets :** `qa360`, `senbimo`, `ytosign`, `kalmqa-lab`, `contract-reader`.
- **Thème :** « console de fiabilité » (spec §6) ; contraste WCAG AA ; pas d'animation d'apparition au scroll.
- **Fichiers hors périmètre :** `/contract-reader` et `/api/*` gardent leurs URL et leur code. Seuls `app/contract-reader/layout.tsx` et la bannière sont ajoutés.

---

## Carte des fichiers

| Fichier | Rôle |
|---|---|
| `.gitignore`, `.nvmrc`, `.eslintrc.json`, `tsconfig.json`, `next.config.js`, `package.json` | Outillage |
| `playwright.config.ts` | Tests E2E (desktop + mobile, serveur web) |
| `playwright.unit.config.ts` | Tests unitaires (sans navigateur) |
| `lighthouserc.json` | Seuils Lighthouse |
| `.github/workflows/ci.yml` | CI |
| `middleware.ts` | Redirection de `/` selon la langue |
| `lib/i18n.ts` | Langues, choix de la langue, bascule de chemin |
| `lib/format.ts` | Format des dates (mois + année) |
| `lib/seo.ts` | `alternates` hreflang |
| `content/types.ts` | Types de contenu et liste des slugs |
| `content/shared.ts` | Constantes (URL, e-mail, CV) et recommandations |
| `content/home.fr.ts`, `content/home.en.ts` | Textes de l'accueil et libellés |
| `content/projects.fr.ts`, `content/projects.en.ts` | Les 5 études de cas |
| `content/index.ts` | `getHome`, `getProject`, `getProjects`, `isProjectSlug` |
| `app/layout.tsx` | Racine transparente |
| `app/not-found.tsx` | 404 des URL inconnues |
| `app/[locale]/layout.tsx` | `<html lang>`, polices, en-tête, pied de page, métadonnées |
| `app/[locale]/page.tsx` | Accueil |
| `app/[locale]/not-found.tsx` | 404 dans le site |
| `app/[locale]/projects/[slug]/page.tsx` | Étude de cas |
| `app/[locale]/opengraph-image.tsx` | Image de partage |
| `app/sitemap.ts`, `app/robots.ts` | SEO |
| `app/contract-reader/layout.tsx`, `app/contract-reader/DemoPausedBanner.tsx` | Mise en page de la démo et bannière |
| `components/portfolio/*.tsx` | Composants d'interface |
| `public/projects/**`, `public/cv/**` | Visuels et CV caviardé |
| `tests/unit/*.spec.ts`, `tests/unit/helpers.ts` | Tests unitaires |
| `tests/e2e/*.spec.ts` | Tests E2E |

---

### Tâche 1 : socle d'outillage et `lib/i18n`

**Fichiers :**
- Modifier : `.gitignore`, `tsconfig.json`, `next.config.js`, `package.json`
- Créer : `.nvmrc`, `.eslintrc.json`, `playwright.config.ts`, `playwright.unit.config.ts`, `lib/i18n.ts`, `tests/unit/i18n.spec.ts`
- Supprimer : `app/page.tsx.backup`, `app/page-maintenance.tsx` (code mort)

**Interfaces :**
- Produit (`lib/i18n.ts`) :
  ```ts
  export const locales: readonly ['fr', 'en'];
  export type Locale = 'fr' | 'en';
  export const defaultLocale: Locale; // 'fr'
  export function isLocale(value: string): value is Locale;
  export function pickLocale(acceptLanguage: string | null): Locale;
  export function switchLocalePath(pathname: string, target: Locale): string;
  ```
- Scripts npm produits : `lint`, `typecheck`, `test:unit`, `test:e2e`, `lhci`.

- [ ] **Étape 1 : hygiène du repo**

Ajouter à la fin de `.gitignore` :

```gitignore
# Dépendances et restes locaux (branche b2bShop non déployée)
node_modules/
apps/
..bfg-report/
# Rapports de tests
playwright-report/
test-results/
.lighthouseci/
```

Créer `.nvmrc` :

```
22
```

Dans `tsconfig.json`, remplacer `"exclude": ["node_modules"]` par :

```json
"exclude": ["node_modules", "apps", "..bfg-report", "playwright-report", "test-results", ".lighthouseci"]
```

Supprimer le code mort :

```bash
git rm app/page.tsx.backup app/page-maintenance.tsx
```

Vérifier : `git status --short` ne liste plus `apps/`, `node_modules/` ni `..bfg-report/`.

- [ ] **Étape 2 : installer les outils**

```bash
export PATH="$HOME/.nvm/versions/node/v22.23.2/bin:$PATH"
npm ci
npm install -D --save-exact @playwright/test@1.65.1 @axe-core/playwright@4.14.1 @lhci/cli@0.16.1 eslint@8.57.1 eslint-config-next@14.2.35
npx playwright install chromium
```

Dans `package.json`, remplacer le bloc `scripts` par :

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
  "typecheck": "tsc --noEmit",
  "test:unit": "playwright test --config playwright.unit.config.ts",
  "test:e2e": "playwright test",
  "lhci": "lhci autorun",
  "vercel-build": "next build"
}
```

- [ ] **Étape 3 : ESLint**

Créer `.eslintrc.json`. Les fichiers ignorés sont du code existant hors périmètre (spec §8) ; `app/page.tsx` est supprimé à la tâche 4, qui retire aussi son exclusion.

```json
{
  "extends": "next/core-web-vitals",
  "ignorePatterns": [
    "app/page.tsx",
    "app/contract-reader/page.tsx",
    "app/api/**",
    "app/components/**",
    "app/hooks/**"
  ]
}
```

Dans `next.config.js`, ajouter une clé à `nextConfig`, juste après `env` :

```js
  eslint: {
    dirs: ['app', 'lib', 'tests'],
  },
```

- [ ] **Étape 4 : configurations Playwright**

Créer `playwright.unit.config.ts` :

```ts
import { defineConfig } from '@playwright/test';

// Tests unitaires : fonctions pures et contenus, sans navigateur ni serveur.
export default defineConfig({
  testDir: './tests/unit',
  reporter: [['list']],
});
```

Créer `playwright.config.ts` :

```ts
import { defineConfig, devices } from '@playwright/test';

const PORT = 3100;
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: 0,
  reporter: isCI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    // En CI, on teste le build de production ; en local, le serveur de dev.
    command: isCI ? `npm run start -- -p ${PORT}` : `npm run dev -- -p ${PORT}`,
    url: `http://localhost:${PORT}/api/sample-contract`,
    reuseExistingServer: !isCI,
    timeout: 120_000,
  },
});
```

- [ ] **Étape 5 : écrire le test unitaire de `lib/i18n` (il doit échouer)**

Créer `tests/unit/i18n.spec.ts` :

```ts
import { test, expect } from '@playwright/test';
import { isLocale, pickLocale, switchLocalePath } from '../../lib/i18n';

test.describe('pickLocale', () => {
  const cases: [string | null, 'fr' | 'en'][] = [
    [null, 'fr'],
    ['', 'fr'],
    ['fr-FR,fr;q=0.9,en;q=0.8', 'fr'],
    ['en-US,en;q=0.9,fr;q=0.8', 'en'],
    ['de-DE,de;q=0.9', 'fr'],
    ['de-DE,en;q=0.5', 'en'],
    ['fr;q=0.4,en;q=0.6', 'en'],
    ['en;q=0,fr', 'fr'],
    ['*', 'fr'],
  ];
  for (const [header, expected] of cases) {
    test(`${JSON.stringify(header)} → ${expected}`, () => {
      expect(pickLocale(header)).toBe(expected);
    });
  }
});

test.describe('switchLocalePath', () => {
  test('remplace le segment de langue et garde le reste', () => {
    expect(switchLocalePath('/fr/projects/ytosign', 'en')).toBe('/en/projects/ytosign');
    expect(switchLocalePath('/en', 'fr')).toBe('/fr');
  });
  test("renvoie l'accueil de la langue cible pour un chemin sans langue", () => {
    expect(switchLocalePath('/contract-reader', 'en')).toBe('/en');
    expect(switchLocalePath('/', 'en')).toBe('/en');
  });
});

test('isLocale', () => {
  expect(isLocale('fr')).toBe(true);
  expect(isLocale('en')).toBe(true);
  expect(isLocale('de')).toBe(false);
});
```

Lancer : `npm run test:unit`
Attendu : ÉCHEC, car `../../lib/i18n` est introuvable.

- [ ] **Étape 6 : implémenter `lib/i18n.ts`**

```ts
export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Choisit la langue du site à partir de l'en-tête Accept-Language (q-values respectées). */
export function pickLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  const ranked = acceptLanguage
    .split(',')
    .map((part, index) => {
      const [tag = '', ...params] = part.trim().split(';');
      const qParam = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
      const quality = qParam ? Number(qParam.slice(2)) : 1;
      const lang = tag.trim().toLowerCase().split('-')[0] ?? '';
      return { lang, quality: Number.isFinite(quality) ? quality : 0, index };
    })
    .filter((entry) => entry.quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);
  const match = ranked.find((entry) => isLocale(entry.lang));
  return match ? (match.lang as Locale) : defaultLocale;
}

/** `/fr/projects/x` → `/en/projects/x` ; un chemin sans langue renvoie l'accueil de la langue cible. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const segments = pathname.split('/');
  if (segments.length > 1 && isLocale(segments[1] ?? '')) {
    segments[1] = target;
    return segments.join('/');
  }
  return `/${target}`;
}
```

- [ ] **Étape 7 : tout vérifier**

```bash
npm run test:unit
npm run lint
npm run typecheck
```

Attendu :
- `test:unit` : 14 tests réussis.
- `lint` : « No ESLint warnings or errors ».
- `typecheck` : aucune sortie, code 0.

Si `lint` signale une erreur dans un fichier hors `lib/` et `tests/` qui n'est pas exclu, arrêter et la signaler : elle ne fait pas partie de ce chantier.

- [ ] **Étape 8 : commit**

```bash
git add .gitignore .nvmrc tsconfig.json next.config.js package.json package-lock.json .eslintrc.json playwright.config.ts playwright.unit.config.ts lib/i18n.ts tests/unit/i18n.spec.ts
git commit -m "chore(portfolio): outillage de test (Playwright, ESLint) et choix de la langue

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

(Les suppressions de l'étape 1 sont déjà indexées par `git rm`.)

---

### Tâche 2 : modèle de contenu et textes de l'accueil (FR/EN)

**Fichiers :**
- Créer : `content/types.ts`, `content/shared.ts`, `content/home.fr.ts`, `content/home.en.ts`, `content/index.ts`, `lib/format.ts`
- Tests : `tests/unit/helpers.ts`, `tests/unit/home-content.spec.ts`, `tests/unit/format.spec.ts`

**Interfaces :**
- Consomme : `Locale`, de `lib/i18n.ts`.
- Produit :
  - `content/types.ts` : `projectSlugs`, `ProjectSlug`, `Tone`, `Metric`, `LinkItem`, `PipelineStep`, `Group`, `TimelineEntry`, `Recommendation`, `Media`, `HomeContent`, `Project`.
  - `content/shared.ts` : `SITE_URL`, `LINKEDIN_URL`, `LINKEDIN_RECOMMENDATIONS_URL`, `GITHUB_ORG_URL`, `CONTACT_EMAIL`, `CV_FR_PATH`, `recommendations`.
  - `content/index.ts` : `getHome(locale: Locale): HomeContent`.
  - `lib/format.ts` : `formatMonthYear(isoDate: string, locale: Locale): string`.
  - `tests/unit/helpers.ts` : `shape(value: unknown): unknown` et `emptyStrings(value: unknown, path?: string): string[]`.

- [ ] **Étape 1 : écrire les tests (ils doivent échouer)**

`tests/unit/helpers.ts` :

```ts
/** Remplace chaque feuille par son type : deux contenus de même « forme » ont mêmes clés et mêmes longueurs de listes. */
export function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, shape((value as Record<string, unknown>)[key])]),
    );
  }
  return typeof value;
}

/** Liste les chemins des chaînes vides ou blanches. */
export function emptyStrings(value: unknown, path = '$'): string[] {
  if (typeof value === 'string') return value.trim() === '' ? [path] : [];
  if (Array.isArray(value)) return value.flatMap((item, i) => emptyStrings(item, `${path}[${i}]`));
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, v]) => emptyStrings(v, `${path}.${key}`));
  }
  return [];
}
```

`tests/unit/home-content.spec.ts` :

```ts
import { test, expect } from '@playwright/test';
import { homeFr } from '../../content/home.fr';
import { homeEn } from '../../content/home.en';
import { recommendations } from '../../content/shared';
import { emptyStrings, shape } from './helpers';

const TITLE =
  'Lead & Coach QA | SDET QA Architect | Reliability & Quality at Scale | DevOps Automation · CI/CD · Observability';

test('FR et EN ont exactement la même structure', () => {
  expect(shape(homeEn)).toEqual(shape(homeFr));
});

test('aucun texte vide', () => {
  expect(emptyStrings(homeFr)).toEqual([]);
  expect(emptyStrings(homeEn)).toEqual([]);
  expect(emptyStrings(recommendations)).toEqual([]);
});

test('le titre est exactement celui choisi, dans les deux langues', () => {
  expect(homeFr.hero.title).toBe(TITLE);
  expect(homeEn.hero.title).toBe(TITLE);
});

test("4 chiffres clés dans l'en-tête, chacun avec une source", () => {
  for (const home of [homeFr, homeEn]) {
    expect(home.hero.metrics).toHaveLength(4);
    for (const metric of home.hero.metrics) expect(metric.source.trim()).not.toBe('');
  }
});

test('aucun numéro de téléphone ni e-mail personnel publié', () => {
  for (const content of [homeFr, homeEn, recommendations]) {
    const json = JSON.stringify(content);
    expect(json).not.toMatch(/\+33/);
    expect(json).not.toMatch(/@gmail\./);
  }
});

test('4 recommandations datées en ISO, en FR ou en EN', () => {
  expect(recommendations).toHaveLength(4);
  for (const r of recommendations) {
    expect(r.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(['fr', 'en']).toContain(r.lang);
  }
});
```

`tests/unit/format.spec.ts` :

```ts
import { test, expect } from '@playwright/test';
import { formatMonthYear } from '../../lib/format';

test('mois et année, selon la langue', () => {
  expect(formatMonthYear('2026-04-08', 'fr')).toBe('avril 2026');
  expect(formatMonthYear('2026-04-08', 'en')).toBe('April 2026');
  expect(formatMonthYear('2020-10-02', 'fr')).toBe('octobre 2020');
});
```

Lancer : `npm run test:unit`
Attendu : ÉCHEC, modules `content/*` et `lib/format` introuvables.

- [ ] **Étape 2 : `content/types.ts`**

```ts
import type { Locale } from '../lib/i18n';

export const projectSlugs = ['qa360', 'senbimo', 'ytosign', 'kalmqa-lab', 'contract-reader'] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

/** pass = en production / public, info = licence, warn = en pause. */
export type Tone = 'pass' | 'info' | 'warn';

export interface Metric {
  value: string;
  label: string;
  source: string;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface PipelineStep {
  label: string;
  detail?: string;
}

export interface Group {
  title: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  org: string;
  summary: string;
}

export interface Recommendation {
  name: string;
  headline: string;
  company: string;
  /** AAAA-MM-JJ */
  date: string;
  lang: Locale;
  quote: string;
}

export interface Media {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Lien optionnel (ex. la vidéo hébergée sur senbimo.com). */
  href?: string;
}

export interface HomeContent {
  locale: Locale;
  meta: { title: string; description: string };
  nav: {
    projects: string;
    expertise: string;
    career: string;
    contact: string;
    menuLabel: string;
    languageLabel: string;
    skipToContent: string;
  };
  hero: {
    name: string;
    title: string;
    promise: string;
    terminalLine: string;
    metrics: Metric[];
    metricsSourceLabel: string;
    ctaJob: string;
    ctaMission: string;
  };
  projectsSection: { title: string; intro: string; readCaseStudy: string; stackLabel: string };
  expertise: { title: string; intro: string; pillars: Group[]; coach: Group };
  career: {
    title: string;
    entries: TimelineEntry[];
    earlierTitle: string;
    earlier: TimelineEntry[];
    education: Group;
    certifications: Group;
  };
  recommendations: { title: string; intro: string; seeAll: string };
  contact: {
    title: string;
    intro: string;
    job: { title: string; text: string };
    mission: { title: string; text: string; offers: string[] };
    linkedin: string;
    cv: string;
    emailLabel: string;
  };
  caseStudy: {
    back: string;
    role: string;
    period: string;
    links: string;
    codeOnRequest: string;
    media: string;
    problem: string;
    built: string;
    architecture: string;
    stack: string;
    quality: string;
    terminalCaption: string;
    nextSteps: string;
    measuredOn: string;
    projectNav: string;
    previous: string;
    next: string;
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
  };
  footer: { tagline: string; rights: string };
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  pitch: string;
  badge: { label: string; tone: Tone };
  proof: string;
  stack: string[];
  period: string;
  role: string;
  repo: { visibility: 'public' | 'private'; license: string; url?: string };
  links: LinkItem[];
  problem: string;
  features: string[];
  architecture: PipelineStep[];
  architectureNote: string;
  quality: Group[];
  pipeline: { title: string; steps: PipelineStep[] };
  terminal?: string[];
  media: Media[];
  nextSteps: string[];
}
```

- [ ] **Étape 3 : `content/shared.ts`**

```ts
import type { Recommendation } from './types';

export const SITE_URL = 'https://www.xyqo.ai';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/diopbassirou/';
export const LINKEDIN_RECOMMENDATIONS_URL = 'https://www.linkedin.com/in/diopbassirou/details/recommendations/';
export const GITHUB_ORG_URL = 'https://github.com/xyqotech';
export const CONTACT_EMAIL = 'support@xyqo.ai';
export const CV_FR_PATH = '/cv/bassirou-diop-cv-fr.pdf';

/** Extraits verbatim des recommandations LinkedIn (29/11/2026), dans leur langue d'origine. */
export const recommendations: Recommendation[] = [
  {
    name: 'Adrien Delaune',
    headline: 'Engineering Manager Developer Experience, Quality',
    company: 'Believe',
    date: '2026-04-08',
    lang: 'fr',
    quote:
      "Malgré ce temps court, son impact a été immédiat. En effet, grâce à son expertise, l'équipe a pu monter en compétence et s'approprier la stack Playwright intégrée à notre écosystème QA.",
  },
  {
    name: 'Sébastien Pousse',
    headline: 'Lead Manager QA',
    company: 'Leetchi',
    date: '2025-10-05',
    lang: 'fr',
    quote:
      'Grâce à ses interventions, la couverture de test automatisée a significativement progressé et les cycles de livraison se sont accélérés, tout en renforçant la fiabilité globale du produit.',
  },
  {
    name: 'Anoop Gupta',
    headline: 'Solutions Architect',
    company: 'Publicis Sapient',
    date: '2025-09-10',
    lang: 'en',
    quote:
      'He stood out for his strong QA automation expertise and knowledge on AI powered automation frameworks, attention to detail, and collaborative mindset, which made him a key contributor to our projects.',
  },
  {
    name: 'Souleymane Gnandou',
    headline: 'Platform Engineering Lead',
    company: 'Kering',
    date: '2020-10-02',
    lang: 'en',
    quote:
      'He has helped us building a solid and almost no production incident service because he has the experience and the open mind to identify any risks that might occur in production while he builds his testing strategy.',
  },
];
```

- [ ] **Étape 4 : `content/home.fr.ts`**

```ts
import type { HomeContent } from './types';

export const homeFr: HomeContent = {
  locale: 'fr',
  meta: {
    title: 'Bassirou Diop — Lead & Coach QA, SDET QA Architect',
    description:
      "Portfolio de Bassirou Diop : qualité et fiabilité à l'échelle, automatisation des tests, CI/CD et observabilité. Cinq réalisations détaillées : QA360, SenBimo, Ytosign, kalmqa-lab et Contract Reader.",
  },
  nav: {
    projects: 'Réalisations',
    expertise: 'Expertise',
    career: 'Parcours',
    contact: 'Contact',
    menuLabel: 'Navigation principale',
    languageLabel: 'Langue',
    skipToContent: 'Aller au contenu',
  },
  hero: {
    name: 'Bassirou Diop',
    title:
      'Lead & Coach QA | SDET QA Architect | Reliability & Quality at Scale | DevOps Automation · CI/CD · Observability',
    promise:
      'Je prends la responsabilité des résultats de qualité et de fiabilité, pas seulement des activités de test.',
    terminalLine: '~/xyqo $ ls produits/ → qa360 senbimo ytosign kalmqa-lab contract-reader',
    metrics: [
      { value: '10+', label: "ans d'assurance qualité", source: 'CV 2026' },
      { value: '−40 %', label: 'de régressions post-déploiement', source: 'France Télévisions (CV)' },
      { value: '1 000+', label: 'tests E2E Cypress', source: 'Leetchi (LinkedIn)' },
      { value: '−45 %', label: 'de MTTR', source: 'Kering (LinkedIn)' },
    ],
    metricsSourceLabel: 'Source :',
    ctaJob: 'Un poste ?',
    ctaMission: 'Une mission ?',
  },
  projectsSection: {
    title: 'Réalisations',
    intro:
      "Cinq produits conçus, construits et exploités de bout en bout. Chaque étude de cas détaille l'architecture, les tests, la CI et ce qui reste à faire.",
    readCaseStudy: "Lire l'étude de cas",
    stackLabel: 'Technologies',
  },
  expertise: {
    title: "Ce que j'apporte",
    intro: 'Quatre piliers, une même exigence : une qualité mesurable, de la conception à la production.',
    pillars: [
      {
        title: 'Stratégie et gouvernance qualité',
        items: [
          'Stratégie de test shift-left et shift-right',
          'Quality gates mesurables en CI/CD',
          'Comités Go/NoGo et suivi post-déploiement',
          'KPI qualité (Xray, Jira) et reporting',
        ],
      },
      {
        title: 'Automatisation SDET',
        items: [
          'Playwright, Cypress, Selenium, WebdriverIO',
          'API : Postman, Karate, contrats OpenAPI',
          'Performance : k6 et Grafana',
          'Données de test : génération, masquage, bases SQL et NoSQL',
        ],
      },
      {
        title: 'DevOps et CI/CD',
        items: [
          'GitHub Actions, GitLab CI, Jenkins, Azure DevOps',
          'Images Docker multi-architecture vérifiées avant publication',
          'Terraform sur GCP',
          'Secrets hors du code (Vault, variables chiffrées)',
        ],
      },
      {
        title: 'Observabilité et fiabilité',
        items: [
          'Grafana, Prometheus, Alertmanager',
          'Kibana, Dynatrace',
          "Analyse d'incidents et RCA",
          "Pannes provoquées pour valider l'alerte",
        ],
      },
    ],
    coach: {
      title: 'Coach QA',
      items: [
        '4 squads formées et coachées aux bonnes pratiques BDD (Sonepar)',
        'Équipe Believe montée en compétence sur Playwright en deux mois',
        "KalmQA : formation gratuite à l'automatisation des tests et au DevOps",
      ],
    },
  },
  career: {
    title: 'Parcours',
    entries: [
      {
        period: "2025 — aujourd'hui",
        role: 'Fondateur',
        org: 'XYQO · QA360',
        summary:
          'Mission Believe (oct. 2025 – janv. 2026) : stack Playwright montée de zéro. Conception et exploitation de mes produits : QA360, SenBimo, Ytosign, kalmqa-lab.',
      },
      {
        period: 'oct. 2021 — nov. 2025',
        role: 'Senior QA Consultant (freelance)',
        org: 'France Télévisions · Leetchi',
        summary:
          "France TV, QA Lead : gouvernance qualité d'une plateforme OTT multicanale, suites Cypress et Playwright en CI/CD, −40 % de régressions post-déploiement. Leetchi, Senior QA Automation : framework Cypress de plus de 1 000 tests E2E, stack k6 et Grafana, latence P95 divisée par 3 sous charge.",
      },
      {
        period: 'oct. 2020 — oct. 2022',
        role: 'QA Lead & Coach',
        org: 'Publicis Sapient · Sonepar',
        summary:
          "WebdriverIO, Cypress et Karate pour les équipes back-end et data ; 4 squads coachées ; tableaux de bord KPI (Xray, Jira) de plus de 300 indicateurs ; −30 % d'incidents clients.",
      },
      {
        period: 'oct. 2018 — juin 2020',
        role: 'Lead QA Middleware',
        org: 'Kering',
        summary:
          'Automatisation de la passerelle Galassia (Selenium et Cucumber) sur un trafic Kafka de 150 millions de messages par jour ; monitoring Kibana et Grafana ; MTTR −45 % ; aucune régression critique sur 12 mois de migration.',
      },
      {
        period: 'juil. 2017 — sept. 2018',
        role: 'Analyste QA, support production',
        org: 'Chronopost',
        summary:
          "Tests E2E et régressions Selenium sur la plateforme douane et export ; backlog d'anomalies réduit de 40 %.",
      },
      {
        period: 'avr. 2016 — juil. 2017',
        role: 'Lead QA, coordinateur QA et UAT',
        org: 'Orange',
        summary:
          'Programme Delivery Entreprise (offres convergentes) : stratégie de test, campagnes UAT, coordination QA dans un cadre SAFe.',
      },
    ],
    earlierTitle: 'Expériences précédentes (2009 – 2016)',
    earlier: [
      {
        period: 'janv. 2015 — mars 2016',
        role: 'Testeur QA',
        org: 'Enedis',
        summary: 'Prise de rendez-vous et optimisation des tournées des techniciens.',
      },
      {
        period: 'oct. 2012 — déc. 2014',
        role: 'Analyste QA transversal',
        org: 'Orange',
        summary: 'Tests E2E des flux de commande et de facturation.',
      },
      {
        period: 'mars 2011 — juil. 2012',
        role: 'Ingénieur études et développement',
        org: 'Renault',
        summary: 'Application RS3 Minute de maintenance et de rendez-vous véhicules.',
      },
      {
        period: 'déc. 2009 — févr. 2011',
        role: 'Ingénieur développement web',
        org: 'Crédit Agricole SA',
        summary: 'Refonte des portails pleinchamp.com et winealley.com.',
      },
    ],
    education: {
      title: 'Formation',
      items: [
        "Master Architecte logiciel, développeur d'applications · ETNA (filière alternance d'EPITECH), 2008–2010",
        'Licence professionnelle Systèmes informatiques et logiciels · Université de Toulouse, 2007–2008',
      ],
    },
    certifications: { title: 'Certifications', items: ['ITIL', 'Scrum', 'Selenium'] },
  },
  recommendations: {
    title: 'Recommandations',
    intro: "Extraits de recommandations LinkedIn, dans leur langue d'origine.",
    seeAll: 'Voir toutes les recommandations sur LinkedIn',
  },
  contact: {
    title: 'Contact',
    intro: 'Deux façons de travailler ensemble.',
    job: {
      title: 'Un poste ?',
      text: "Ouvert aux rôles de QA Lead, SDET / QA Architect et Reliability Engineer, en France et à l'international.",
    },
    mission: {
      title: 'Une mission ?',
      text: 'Pour une mission de conseil ou de mise en place :',
      offers: [
        'Audit qualité et stratégie de test',
        'Automatisation des tests (Playwright, Cypress, k6)',
        'CI/CD, quality gates et observabilité',
      ],
    },
    linkedin: 'Profil LinkedIn',
    cv: 'CV (PDF)',
    emailLabel: 'E-mail',
  },
  caseStudy: {
    back: '← Toutes les réalisations',
    role: 'Rôle',
    period: 'Période',
    links: 'Liens',
    codeOnRequest: 'code présenté sur demande',
    media: 'Aperçu',
    problem: 'Le problème',
    built: "Ce que j'ai construit",
    architecture: 'Architecture',
    stack: 'Technologies',
    quality: 'Qualité et fiabilité',
    terminalCaption: 'Sortie réelle de la commande',
    nextSteps: 'Prochaines étapes',
    measuredOn: 'Chiffres mesurés le 29/11/2026',
    projectNav: 'Autres réalisations',
    previous: 'Réalisation précédente',
    next: 'Réalisation suivante',
    ctaTitle: 'Un projet similaire ?',
    ctaText: 'Parlons de votre contexte : un poste ou une mission.',
    ctaButton: 'Me contacter',
  },
  footer: {
    tagline: 'Qualité et fiabilité, de la conception à la production.',
    rights: 'Tous droits réservés.',
  },
};
```

- [ ] **Étape 5 : `content/home.en.ts`**

```ts
import type { HomeContent } from './types';

export const homeEn: HomeContent = {
  locale: 'en',
  meta: {
    title: 'Bassirou Diop — Lead & Coach QA, SDET QA Architect',
    description:
      "Bassirou Diop's portfolio: reliability and quality at scale, test automation, CI/CD and observability. Five detailed projects: QA360, SenBimo, Ytosign, kalmqa-lab and Contract Reader.",
  },
  nav: {
    projects: 'Projects',
    expertise: 'Expertise',
    career: 'Career',
    contact: 'Contact',
    menuLabel: 'Main navigation',
    languageLabel: 'Language',
    skipToContent: 'Skip to content',
  },
  hero: {
    name: 'Bassirou Diop',
    title:
      'Lead & Coach QA | SDET QA Architect | Reliability & Quality at Scale | DevOps Automation · CI/CD · Observability',
    promise: 'I take ownership of quality and reliability outcomes, not just testing activities.',
    terminalLine: '~/xyqo $ ls products/ → qa360 senbimo ytosign kalmqa-lab contract-reader',
    metrics: [
      { value: '10+', label: 'years in quality assurance', source: 'Résumé 2026' },
      { value: '−40%', label: 'post-release regressions', source: 'France Télévisions (résumé)' },
      { value: '1,000+', label: 'Cypress E2E tests', source: 'Leetchi (LinkedIn)' },
      { value: '−45%', label: 'MTTR', source: 'Kering (LinkedIn)' },
    ],
    metricsSourceLabel: 'Source:',
    ctaJob: 'Hiring?',
    ctaMission: 'Consulting?',
  },
  projectsSection: {
    title: 'Projects',
    intro:
      'Five products designed, built and run end to end. Each case study covers the architecture, the tests, the CI and what is left to do.',
    readCaseStudy: 'Read the case study',
    stackLabel: 'Technologies',
  },
  expertise: {
    title: 'What I bring',
    intro: 'Four pillars, one standard: measurable quality, from design to production.',
    pillars: [
      {
        title: 'Quality strategy and governance',
        items: [
          'Shift-left and shift-right test strategy',
          'Measurable quality gates in CI/CD',
          'Go/No-Go committees and post-release follow-up',
          'Quality KPIs (Xray, Jira) and reporting',
        ],
      },
      {
        title: 'SDET automation',
        items: [
          'Playwright, Cypress, Selenium, WebdriverIO',
          'APIs: Postman, Karate, OpenAPI contracts',
          'Performance: k6 and Grafana',
          'Test data: generation, masking, SQL and NoSQL databases',
        ],
      },
      {
        title: 'DevOps and CI/CD',
        items: [
          'GitHub Actions, GitLab CI, Jenkins, Azure DevOps',
          'Multi-arch Docker images verified before release',
          'Terraform on GCP',
          'Secrets kept out of code (Vault, encrypted variables)',
        ],
      },
      {
        title: 'Observability and reliability',
        items: [
          'Grafana, Prometheus, Alertmanager',
          'Kibana, Dynatrace',
          'Incident analysis and RCA',
          'Fault injection to validate alerting',
        ],
      },
    ],
    coach: {
      title: 'QA coach',
      items: [
        'Trained and coached 4 squads on BDD practices (Sonepar)',
        'Upskilled the Believe team on Playwright in two months',
        'KalmQA: free training on test automation and DevOps',
      ],
    },
  },
  career: {
    title: 'Career',
    entries: [
      {
        period: '2025 — present',
        role: 'Founder',
        org: 'XYQO · QA360',
        summary:
          'Believe mission (Oct 2025 – Jan 2026): Playwright stack built from scratch. Design and operation of my own products: QA360, SenBimo, Ytosign, kalmqa-lab.',
      },
      {
        period: 'Oct 2021 — Nov 2025',
        role: 'Senior QA Consultant (freelance)',
        org: 'France Télévisions · Leetchi',
        summary:
          'France TV, QA Lead: quality governance for a multi-channel OTT platform, Cypress and Playwright suites in CI/CD, −40% post-release regressions. Leetchi, Senior QA Automation: Cypress framework with 1,000+ E2E tests, k6 and Grafana stack, P95 latency cut threefold under load.',
      },
      {
        period: 'Oct 2020 — Oct 2022',
        role: 'QA Lead & Coach',
        org: 'Publicis Sapient · Sonepar',
        summary:
          'WebdriverIO, Cypress and Karate for back-end and data teams; 4 squads coached; KPI dashboards (Xray, Jira) covering 300+ metrics; −30% customer incidents.',
      },
      {
        period: 'Oct 2018 — Jun 2020',
        role: 'Lead QA Middleware',
        org: 'Kering',
        summary:
          'Automated the Galassia gateway (Selenium and Cucumber) on 150 million Kafka messages a day; Kibana and Grafana monitoring; MTTR −45%; zero critical regression over a 12-month migration.',
      },
      {
        period: 'Jul 2017 — Sep 2018',
        role: 'QA analyst, production support',
        org: 'Chronopost',
        summary: 'E2E tests and Selenium regressions on the customs and export platform; defect backlog cut by 40%.',
      },
      {
        period: 'Apr 2016 — Jul 2017',
        role: 'Lead QA, QA and UAT coordinator',
        org: 'Orange',
        summary:
          'Enterprise Delivery programme (converged offers): test strategy, UAT campaigns, QA coordination within a SAFe framework.',
      },
    ],
    earlierTitle: 'Earlier experience (2009 – 2016)',
    earlier: [
      {
        period: 'Jan 2015 — Mar 2016',
        role: 'QA tester',
        org: 'Enedis',
        summary: 'Appointment booking and technician route optimisation.',
      },
      {
        period: 'Oct 2012 — Dec 2014',
        role: 'Cross-functional QA analyst',
        org: 'Orange',
        summary: 'E2E tests of ordering and billing flows.',
      },
      {
        period: 'Mar 2011 — Jul 2012',
        role: 'Software engineer',
        org: 'Renault',
        summary: 'RS3 Minute vehicle maintenance and appointment application.',
      },
      {
        period: 'Dec 2009 — Feb 2011',
        role: 'Web developer',
        org: 'Crédit Agricole SA',
        summary: 'Redesign of the pleinchamp.com and winealley.com portals.',
      },
    ],
    education: {
      title: 'Education',
      items: [
        "Master's degree, software architect and application developer · ETNA (EPITECH work-study track), 2008–2010",
        'Professional bachelor in computer systems and software · Université de Toulouse, 2007–2008',
      ],
    },
    certifications: { title: 'Certifications', items: ['ITIL', 'Scrum', 'Selenium'] },
  },
  recommendations: {
    title: 'Recommendations',
    intro: 'Excerpts from LinkedIn recommendations, in their original language.',
    seeAll: 'See all recommendations on LinkedIn',
  },
  contact: {
    title: 'Contact',
    intro: 'Two ways to work together.',
    job: {
      title: 'Hiring?',
      text: 'Open to QA Lead, SDET / QA Architect and Reliability Engineer roles, in France and internationally.',
    },
    mission: {
      title: 'Consulting?',
      text: 'For a consulting or set-up engagement:',
      offers: [
        'Quality audit and test strategy',
        'Test automation (Playwright, Cypress, k6)',
        'CI/CD, quality gates and observability',
      ],
    },
    linkedin: 'LinkedIn profile',
    cv: 'Résumé (PDF, in French)',
    emailLabel: 'Email',
  },
  caseStudy: {
    back: '← All projects',
    role: 'Role',
    period: 'Period',
    links: 'Links',
    codeOnRequest: 'code shown on request',
    media: 'Preview',
    problem: 'The problem',
    built: 'What I built',
    architecture: 'Architecture',
    stack: 'Technologies',
    quality: 'Quality and reliability',
    terminalCaption: 'Actual command output',
    nextSteps: 'Next steps',
    measuredOn: 'Figures measured on 2026-11-29',
    projectNav: 'Other projects',
    previous: 'Previous project',
    next: 'Next project',
    ctaTitle: 'A similar project?',
    ctaText: "Let's talk about your context: a role or a mission.",
    ctaButton: 'Get in touch',
  },
  footer: {
    tagline: 'Quality and reliability, from design to production.',
    rights: 'All rights reserved.',
  },
};
```

- [ ] **Étape 6 : `content/index.ts` et `lib/format.ts`**

`content/index.ts` (version de la tâche 2, complétée en tâche 3) :

```ts
import type { Locale } from '../lib/i18n';
import type { HomeContent } from './types';
import { homeFr } from './home.fr';
import { homeEn } from './home.en';

const home: Record<Locale, HomeContent> = { fr: homeFr, en: homeEn };

export function getHome(locale: Locale): HomeContent {
  return home[locale];
}
```

`lib/format.ts` :

```ts
import type { Locale } from './i18n';

/** « avril 2026 » / « April 2026 », sans dépendre du fuseau de la machine. */
export function formatMonthYear(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
```

- [ ] **Étape 7 : vérifier**

```bash
npm run test:unit
npm run typecheck
```

Attendu : tous les tests unitaires passent (i18n, home-content, format) ; le typecheck ne produit aucune sortie.

- [ ] **Étape 8 : commit**

```bash
git add content/types.ts content/shared.ts content/home.fr.ts content/home.en.ts content/index.ts lib/format.ts tests/unit/helpers.ts tests/unit/home-content.spec.ts tests/unit/format.spec.ts
git commit -m "feat(portfolio): modèle de contenu typé et textes de l'accueil FR/EN

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Tâche 3 : contenus des 5 études de cas (FR/EN)

**Fichiers :**
- Créer : `content/projects.fr.ts`, `content/projects.en.ts`
- Modifier : `content/index.ts` (version complète ci-dessous)
- Test : `tests/unit/projects.spec.ts`

**Interfaces :**
- Consomme : `Project`, `ProjectSlug` et `projectSlugs` (tâche 2) ; `shape` et `emptyStrings` (tâche 2).
- Produit :
  - `projectsFr` et `projectsEn` : `Record<ProjectSlug, Project>`, dans l'ordre canonique.
  - `content/index.ts` :
    ```ts
    getHome(locale: Locale): HomeContent
    getProject(locale: Locale, slug: ProjectSlug): Project
    getProjects(locale: Locale): Project[]
    isProjectSlug(value: string): value is ProjectSlug
    ```
  - `media` vaut `[]` pour tous les projets à ce stade ; la tâche 7 le remplit.

- [ ] **Étape 1 : écrire le test (il doit échouer)**

`tests/unit/projects.spec.ts` :

```ts
import { test, expect } from '@playwright/test';
import { projectsFr } from '../../content/projects.fr';
import { projectsEn } from '../../content/projects.en';
import { projectSlugs } from '../../content/types';
import { emptyStrings, shape } from './helpers';

const PRIVATE = ['qa360', 'senbimo', 'ytosign', 'contract-reader'] as const;
const both = [projectsFr, projectsEn];

test('FR et EN décrivent les projets avec la même structure', () => {
  expect(shape(projectsEn)).toEqual(shape(projectsFr));
});

test('aucun texte vide', () => {
  for (const projects of both) expect(emptyStrings(projects)).toEqual([]);
});

test('ordre canonique et slugs cohérents', () => {
  for (const projects of both) {
    expect(Object.keys(projects)).toEqual([...projectSlugs]);
    for (const slug of projectSlugs) expect(projects[slug].slug).toBe(slug);
  }
});

test('même visibilité de dépôt dans les deux langues', () => {
  for (const slug of projectSlugs) {
    expect(projectsEn[slug].repo.visibility).toBe(projectsFr[slug].repo.visibility);
    expect(projectsEn[slug].repo.url).toBe(projectsFr[slug].repo.url);
  }
});

test('dépôts privés : ni lien GitHub, ni « open source »', () => {
  for (const projects of both) {
    for (const slug of PRIVATE) {
      const project = projects[slug];
      expect(project.repo.visibility).toBe('private');
      expect(project.repo.url).toBeUndefined();
      expect(project.links.map((l) => l.href).join(' ')).not.toContain('github.com');
      expect(JSON.stringify(project).toLowerCase()).not.toMatch(/open[ -]?source/);
    }
  }
});

test('kalmqa-lab est public et pointe vers son dépôt', () => {
  for (const projects of both) {
    const lab = projects['kalmqa-lab'];
    expect(lab.repo.visibility).toBe('public');
    expect(lab.repo.url).toBe('https://github.com/xyqotech/kalmqa-lab');
  }
});

test('Contract Reader : aucun lien de démo tant que le back-end est suspendu', () => {
  for (const projects of both) {
    const reader = projects['contract-reader'];
    expect(reader.links).toEqual([]);
    expect(reader.badge.tone).toBe('warn');
  }
});

test('aucun numéro de téléphone ni e-mail personnel', () => {
  for (const projects of both) {
    const json = JSON.stringify(projects);
    expect(json).not.toMatch(/\+33/);
    expect(json).not.toMatch(/@gmail\./);
  }
});
```

Lancer : `npm run test:unit`
Attendu : ÉCHEC, `content/projects.fr` introuvable.

- [ ] **Étape 2 : `content/projects.fr.ts`**

```ts
import type { Project, ProjectSlug } from './types';

export const projectsFr: Record<ProjectSlug, Project> = {
  qa360: {
    slug: 'qa360',
    name: 'QA360',
    pitch: "Un résultat de test qu'on peut remettre à quelqu'un qui ne vous fait pas confiance.",
    badge: { label: 'Licence MIT · v3.0.0', tone: 'info' },
    proof: 'Preuves de tests signées Ed25519, vérifiables hors ligne par un tiers. Trois verdicts : pass, fail, inconclusive.',
    stack: ['TypeScript', 'Node.js 20+', 'Ed25519', 'Playwright', 'pnpm'],
    period: 'Depuis octobre 2025',
    role: 'Fondateur : conception, développement, tests et publication',
    repo: { visibility: 'private', license: 'Licence MIT' },
    links: [],
    problem:
      "« 42 passed » se lit de la même façon, que les 42 tests couvrent ou non le même périmètre qu'hier : une suite qui perd discrètement un fichier reste verte. Et personne en dehors de l'équipe ne peut vérifier ce qui a réellement été testé.",
    features: [
      "qa360 run exécute les contrôles (gates) d'un pack et signe une preuve JSON en Ed25519 : le verdict, le périmètre exact et ce qui n'a pas pu être décidé.",
      'qa360 run -- npx playwright test scelle la liste des tests de votre suite existante, pas seulement leur nombre.',
      "qa360 verify contrôle hors ligne la signature, le schéma et le périmètre scellé, sur une machine qui n'a jamais vu le dépôt.",
      'qa360 diff nomme le test qui a disparu entre deux attestations.',
      "Trois verdicts : inconclusive n'est jamais confondu avec un succès ni avec une accusation, et ne sort jamais en code 0.",
      "qa360 audit explore une application à partir de son URL et vérifie ce qu'il y trouve, en un seul geste.",
    ],
    architecture: [
      { label: 'Votre CI' },
      { label: 'qa360 run', detail: 'gates ou suite existante' },
      { label: 'Preuve JSON', detail: 'signée Ed25519' },
      { label: 'qa360 verify', detail: 'par un tiers, hors ligne' },
    ],
    architectureNote:
      'CLI Node.js organisé en monorepo pnpm (cli, core, packages). La clé publique suffit pour vérifier une preuve.',
    quality: [
      {
        title: 'Tests',
        items: [
          '256 fichiers de tests (Vitest), dont 170 pour le cœur et 43 pour le CLI',
          'Vérification des preuves testée dans Chromium, Firefox et WebKit, y compris en file:// et hors contexte sécurisé',
          'Smoke test du CLI à chaque CI : doctor, version et badge de preuve signé',
        ],
      },
      {
        title: 'Sécurité',
        items: [
          'Signature Ed25519 : la seule clé publique suffit pour vérifier',
          'Gestion des secrets intégrée : qa360 secrets add, list, doctor',
          'Paquet vérifié par script avant toute publication',
        ],
      },
    ],
    pipeline: {
      title: 'Pipeline CI (GitHub Actions)',
      steps: [
        { label: 'Install', detail: 'pnpm, lockfile figé' },
        { label: 'Build' },
        { label: 'Type-check' },
        { label: 'Tests + couverture', detail: 'matrice de versions Node' },
        { label: 'Smoke test CLI' },
        { label: 'Vérification', detail: '3 navigateurs' },
        { label: 'Publication', detail: 'paquet vérifié, puis npm' },
      ],
    },
    terminal: [
      '$ qa360 run -- npx playwright test',
      '🧪 Suite',
      '   command: npx playwright test',
      '   tool:    playwright 1.57.0 (package.json)',
      '   sealed:  2 passed · 1 skipped · 0 failed — 3 tests sealed (playwright-json)',
    ],
    media: [],
    nextSteps: [
      'Réactiver le lint en CI, mis en pause le temps de corriger la configuration ESLint',
      'Poser le tag v3.0.0 et réactiver la publication sur npm',
      'Ouvrir le dépôt au public',
    ],
  },
  senbimo: {
    slug: 'senbimo',
    name: 'SenBimo',
    pitch:
      'Plateforme sénégalaise de logement : location courte durée et gestion locative longue durée, dans un même produit.',
    badge: { label: 'En production', tone: 'pass' },
    proof: '214 fichiers Vitest, 42 fichiers pgTAP et une vingtaine de parcours E2E Playwright, joués à chaque PR.',
    stack: ['Next.js 16', 'TypeScript', 'Supabase Postgres', 'Vercel', 'Playwright'],
    period: 'Depuis août 2026',
    role: 'Fondateur : produit, développement, QA et exploitation',
    repo: { visibility: 'private', license: 'Licence propriétaire' },
    links: [{ label: 'senbimo.com', href: 'https://senbimo.com' }],
    problem:
      'Réserver un séjour ou confier un bien en gestion locative demande de la confiance : des coordonnées protégées, des paiements tracés, des documents signés. SenBimo réunit voyageurs, hôtes, propriétaires et locataires dans un même parcours, de la réservation au bail.',
    features: [
      'Réservation courte durée : recherche, devis, réservation par code, check-in, avis et litiges',
      'Espace client sans mot de passe, par code reçu par e-mail',
      'Espace hôte : annonces, photos et vidéo, calendrier iCal synchronisé toutes les 30 minutes',
      "Messagerie interne qui masque les coordonnées et bloque les tentatives d'arnaque",
      "Gestion locative : mandat, candidature, bail généré puis signé en ligne via l'API Ytosign, caution, reversements",
      "Back-office : réglages et drapeaux sans redéploiement, cockpit de suivi, double authentification pour l'équipe",
    ],
    architecture: [
      { label: 'Navigateur' },
      { label: 'Next.js 16', detail: 'Vercel, Paris' },
      { label: 'API', detail: 'service role' },
      { label: 'Postgres', detail: 'Supabase, RLS fermé' },
    ],
    architectureNote:
      "Monolithe découpé en modules métier. Seule l'API parle à la base ; les changements de statut passent par des moteurs SQL, et les journaux events, ledger_entries et audit_log sont en ajout seul.",
    quality: [
      {
        title: 'Tests',
        items: [
          "214 fichiers Vitest, dont 52 tests d'intégration sur une vraie base",
          '42 fichiers pgTAP : structure, transitions, immutabilité, RLS, tâches planifiées',
          'Une vingtaine de parcours E2E Playwright, avec et sans JavaScript, sur mobile 360 px et au clavier',
          "Un faux service Ytosign pour tester l'intégration de la signature",
        ],
      },
      {
        title: 'Observabilité',
        items: [
          '/api/health vérifie la chaîne configuration → PostgREST → réglages',
          "Contrôle de santé horaire avec alerte à l'équipe, et secours par pg_cron",
          "Journal d'événements et cockpit de surveillance",
        ],
      },
      {
        title: 'Sécurité',
        items: [
          'HSTS, X-Frame-Options DENY, CSP stricte sur les baux et actes de caution',
          'Limitation de débit, captcha, double authentification, codes à usage unique',
          'Tâches planifiées authentifiées, webhooks signés',
        ],
      },
    ],
    pipeline: {
      title: 'Pipeline CI (GitHub Actions, à chaque PR)',
      steps: [
        { label: 'Lint' },
        { label: 'Typecheck' },
        { label: 'Base remise à zéro', detail: 'Supabase CLI épinglée' },
        { label: 'pgTAP' },
        { label: 'Vitest' },
        { label: 'Build' },
        { label: 'E2E', detail: 'sur next start' },
        { label: 'Déploiement', detail: 'senbimo.com, depuis main' },
      ],
    },
    media: [],
    nextSteps: [
      'Lancement public, visé pour décembre 2026',
      "Ajouter un suivi d'erreurs applicatif en plus des contrôles de santé",
    ],
  },
  ytosign: {
    slug: 'ytosign',
    name: 'Ytosign',
    pitch:
      "Signature électronique auto-hébergeable : les signataires n'ont besoin ni de compte ni d'application, juste d'un lien et d'un code reçu par e-mail.",
    badge: { label: 'Licence Apache-2.0', tone: 'info' },
    proof: 'Image Docker multi-architecture démarrée et vérifiée (/healthz) en CI avant chaque publication.',
    stack: ['Next.js 16', 'PostgreSQL 18', 'Drizzle ORM', 'Docker', 'Playwright'],
    period: 'Depuis octobre 2026',
    role: 'Fondateur : conception, développement, tests et packaging',
    repo: { visibility: 'private', license: 'Licence Apache-2.0' },
    links: [{ label: 'ytosign.com', href: 'https://ytosign.com' }],
    problem:
      "Les services de signature en ligne imposent un compte, un abonnement et un hébergement chez un tiers. Ytosign s'installe chez soi en une image Docker et produit un dossier de preuve que chacun peut vérifier. Niveau visé : signature électronique simple avec dossier de preuve.",
    features: [
      'Circuits de signature séquentiels ou parallèles : signataires, approbateurs, destinataires en copie ; relance, annulation, refus motivé',
      'Placement des champs sur le PDF, à la souris ou au clavier, pages pivotées comprises',
      'Signature pensée pour le mobile : dessin ou saisie, code à usage unique valable 10 minutes, 5 essais',
      "Journal d'audit en ajout seul, chaîné en SHA-256 et protégé par des triggers PostgreSQL",
      "Certificat de preuve avec QR code, sceau PKCS#7 et vérification publique d'un PDF",
      'API REST décrite en OpenAPI 3.1, webhooks signés HMAC, marque blanche, interface FR et EN',
    ],
    architecture: [
      { label: 'Signataire', detail: 'lien + code' },
      { label: 'Next.js 16', detail: 'un seul processus Node' },
      { label: 'PostgreSQL 18' },
      { label: 'Disque', detail: 'documents, sceau' },
    ],
    architectureNote:
      "Un seul processus Node, une base PostgreSQL et des fichiers sur disque. Le métier vit dans src/server (cérémonie de signature, audit, PDF, API, webhooks) ; la livraison des webhooks démarre avec l'application.",
    quality: [
      {
        title: 'Tests',
        items: [
          'Vitest sur un vrai PostgreSQL (32 fichiers), chacun dans sa propre base jetable',
          "Le contrat d'API, le fichier OpenAPI et le guide d'API sont vérifiés par les tests",
          '10 specs Playwright en Page Object Model, sur Chrome desktop et Pixel 7',
        ],
      },
      {
        title: 'Sécurité',
        items: [
          'Modèle de menaces publié dans SECURITY.md, avec une procédure de divulgation privée',
          'Mots de passe en scrypt, jetons de 256 bits stockés hachés, protection CSRF',
          'Image exécutée sans droits root, fichiers sensibles en 0600, pas de CORS',
        ],
      },
      {
        title: 'Observabilité',
        items: [
          '/healthz répond 200 ou 503 selon la configuration et la base',
          'Supervision externe et alertes assurées par kalmqa-lab',
        ],
      },
    ],
    pipeline: {
      title: 'Pipeline CI (GitHub Actions)',
      steps: [
        { label: 'Typecheck + ESLint' },
        { label: 'Vitest', detail: 'service PostgreSQL' },
        { label: 'Playwright' },
        { label: 'Image Docker', detail: 'amd64 et arm64' },
        { label: 'Démarrage à vide', detail: '/healthz, non-root' },
        { label: 'Publication', detail: 'ghcr.io, par digest' },
      ],
    },
    media: [],
    nextSteps: [
      'Poser un premier tag de version (la 0.1.0 est publiée sans tag)',
      'Ajouter un seuil de couverture de code en CI',
      'Ouvrir le dépôt au public',
    ],
  },
  'kalmqa-lab': {
    slug: 'kalmqa-lab',
    name: 'kalmqa-lab',
    pitch:
      "Laboratoire d'infrastructure as code qui déploie, supervise et sauvegarde une vraie application en production : Ytosign.",
    badge: { label: 'Labo IaC · dépôt public', tone: 'pass' },
    proof: "Panne provoquée : l'alerte part en 80 secondes environ, et chaque essai est documenté pas à pas.",
    stack: ['Terraform', 'GCP', 'Docker Compose', 'Prometheus', 'Grafana'],
    period: 'Depuis novembre 2026',
    role: 'Conception, provisionnement, supervision et exploitation',
    repo: { visibility: 'public', license: 'Licence non précisée', url: 'https://github.com/xyqotech/kalmqa-lab' },
    links: [
      { label: 'Code sur GitHub', href: 'https://github.com/xyqotech/kalmqa-lab' },
      { label: "ytosign.com, l'application supervisée", href: 'https://ytosign.com' },
    ],
    problem:
      "Déployer une application ne suffit pas : il faut savoir qu'elle tombe avant les utilisateurs, et pouvoir la restaurer. kalmqa-lab rend tout cela reproductible, et sert de support à KalmQA, une formation gratuite à l'automatisation des tests et au DevOps.",
    features: [
      'Terraform sur GCP : réseau VPC, pare-feu limité aux ports 80 et 443, SSH via IAP, IP fixe, VM e2-small en Belgique',
      'Caddy en HTTPS automatique : seul le proxy est exposé, Grafana et Prometheus passent par un tunnel SSH',
      '10 règles Prometheus : application injoignable ou lente, base injoignable, connexions saturées, disque, mémoire, sauvegarde en retard',
      'Deux tableaux de bord Grafana provisionnés en fichiers ; un compte PostgreSQL de supervision sans accès aux données',
      "Sauvegarde nocturne (base et documents) vers un bucket en écriture seule, rétention 30 jours, et script d'essai de restauration",
      'Sonde externe Cloud Monitoring toutes les 5 minutes, avec alerte par e-mail',
    ],
    architecture: [
      { label: 'Internet' },
      { label: 'Caddy', detail: 'HTTPS' },
      { label: 'Ytosign + PostgreSQL', detail: 'Docker Compose' },
      { label: 'Prometheus', detail: 'Alertmanager, e-mail' },
      { label: 'Grafana', detail: 'tunnel SSH' },
    ],
    architectureNote:
      "Une seule VM héberge la pile Compose. L'image de Ytosign est épinglée par un tag sha- : déployer, c'est changer ce tag dans un commit. Toutes les versions d'outils sont épinglées.",
    quality: [
      {
        title: 'Validation par pannes provoquées',
        items: [
          "Application arrêtée : la sonde échoue à 12 secondes, l'alerte part à 79 secondes",
          "Base arrêtée : /healthz passe à 503, l'alerte part à 80 secondes",
          'Signature réelle en production : empreinte du PDF vérifiée, 16 événements du journal chaînés',
        ],
      },
      {
        title: 'Sécurité',
        items: [
          'Aucun secret dans le dépôt : uniquement des fichiers .example',
          'Ports réduits au minimum, SSH via IAP',
          "Moindre privilège : le serveur ne peut qu'écrire dans le bucket de sauvegarde",
        ],
      },
    ],
    pipeline: {
      title: "Déploiement (manuel aujourd'hui)",
      steps: [
        { label: 'Commit du tag sha-' },
        { label: 'terraform apply' },
        { label: 'docker compose up', detail: 'sur la VM' },
        { label: 'Vérification', detail: '/healthz et alertes' },
      ],
    },
    media: [],
    nextSteps: [
      'Automatiser le déploiement dans GitHub Actions (le dossier de workflows est encore vide)',
      "Ajouter des contrôles automatiques de l'infrastructure : terraform validate et vérification des règles d'alerte",
    ],
  },
  'contract-reader': {
    slug: 'contract-reader',
    name: 'Contract Reader',
    pitch:
      "Analyse de contrats PDF par l'IA : parties, obligations, finances, risques et conformité RGPD, restitués dans un rapport « Board-Ready ».",
    badge: { label: 'Prototype · démo en pause', tone: 'warn' },
    proof: 'Contrat PDF → analyse GPT-4o-mini → rapport PDF généré côté serveur.',
    stack: ['Next.js 14', 'FastAPI', 'OpenAI', 'reportlab', 'Render'],
    period: '2025',
    role: 'Conception et développement, front-end et back-end',
    repo: { visibility: 'private', license: 'Licence propriétaire' },
    links: [],
    problem:
      "Relire un contrat pour en extraire l'essentiel prend du temps et demande de l'expertise. Contract Reader en produit une synthèse structurée en quelques secondes, prête à être présentée en comité.",
    features: [
      'Dépôt par glisser-déposer, compatible Safari et iOS, avec une progression par étapes',
      'Extraction du texte (PyPDF2) et analyse structurée par GPT-4o-mini selon un schéma dédié',
      'Synthèse : objet, parties, obligations des deux côtés, clauses financières, risques, RGPD',
      'Rapport PDF généré côté serveur (reportlab), avec un repli dans le navigateur (jsPDF)',
      "Pas de base de données : l'analyse est calculée à la demande",
    ],
    architecture: [
      { label: 'Navigateur' },
      { label: 'Next.js 14', detail: 'Vercel' },
      { label: 'FastAPI', detail: 'Render' },
      { label: 'OpenAI', detail: 'gpt-4o-mini' },
    ],
    architectureNote:
      "Le front-end envoie le PDF à l'API ; le back-end en extrait le texte, interroge le modèle, puis renvoie une synthèse JSON et l'adresse du rapport PDF.",
    quality: [
      {
        title: 'Ce qui existe',
        items: [
          "Scripts d'intégration manuels sur /health et sur l'analyse",
          'Historique Git purgé des secrets (BFG) et .gitignore durci',
          'API limitée aux fichiers PDF',
        ],
      },
      {
        title: 'Ce qui manque',
        items: [
          'Pas de tests automatisés ni de CI',
          "Le back-end hébergé est suspendu aujourd'hui : la démo est en pause",
        ],
      },
    ],
    pipeline: {
      title: 'Livraison',
      steps: [
        { label: 'Push GitHub' },
        { label: 'Vercel', detail: 'front-end' },
        { label: 'Render', detail: 'back-end, contrôle /health' },
      ],
    },
    media: [],
    nextSteps: [
      "Relancer le back-end et corriger le contrat d'exemple",
      "Ajouter des tests d'API et des parcours E2E, puis une CI",
      'Retirer le bandeau « démo en pause »',
    ],
  },
};
```

- [ ] **Étape 3 : `content/projects.en.ts`**

```ts
import type { Project, ProjectSlug } from './types';

export const projectsEn: Record<ProjectSlug, Project> = {
  qa360: {
    slug: 'qa360',
    name: 'QA360',
    pitch: 'A test result you can hand to someone who does not trust you.',
    badge: { label: 'MIT license · v3.0.0', tone: 'info' },
    proof: 'Ed25519-signed test proofs that a third party can verify offline. Three verdicts: pass, fail, inconclusive.',
    stack: ['TypeScript', 'Node.js 20+', 'Ed25519', 'Playwright', 'pnpm'],
    period: 'Since October 2025',
    role: 'Founder: design, development, testing and release',
    repo: { visibility: 'private', license: 'MIT license' },
    links: [],
    problem:
      '"42 passed" reads the same whether or not those 42 tests cover the same ground as yesterday: a suite that quietly loses a file stays green. And nobody outside the team can check what was actually tested.',
    features: [
      "qa360 run executes a pack's gates and signs an Ed25519 JSON proof: the verdict, the exact perimeter and what could not be decided.",
      'qa360 run -- npx playwright test seals the list of tests your existing suite reported, not just their count.',
      'qa360 verify checks the signature, schema and sealed perimeter offline, on a machine that has never seen the repository.',
      'qa360 diff names the test that left between two attestations.',
      'Three verdicts: inconclusive is never folded into a success or an accusation, and never exits 0.',
      'qa360 audit crawls an application from its URL and verifies what it finds, in one gesture.',
    ],
    architecture: [
      { label: 'Your CI' },
      { label: 'qa360 run', detail: 'gates or existing suite' },
      { label: 'JSON proof', detail: 'Ed25519-signed' },
      { label: 'qa360 verify', detail: 'by a third party, offline' },
    ],
    architectureNote:
      'Node.js CLI organised as a pnpm monorepo (cli, core, packages). The public key is all you need to verify a proof.',
    quality: [
      {
        title: 'Tests',
        items: [
          '256 test files (Vitest), including 170 for the core and 43 for the CLI',
          'Proof verification tested in Chromium, Firefox and WebKit, including file:// and non-secure contexts',
          'CLI smoke test on every CI run: doctor, version and a signed proof badge',
        ],
      },
      {
        title: 'Security',
        items: [
          'Ed25519 signatures: the public key alone is enough to verify',
          'Built-in secrets management: qa360 secrets add, list, doctor',
          'Package verified by script before any release',
        ],
      },
    ],
    pipeline: {
      title: 'CI pipeline (GitHub Actions)',
      steps: [
        { label: 'Install', detail: 'pnpm, frozen lockfile' },
        { label: 'Build' },
        { label: 'Type-check' },
        { label: 'Tests + coverage', detail: 'Node version matrix' },
        { label: 'CLI smoke test' },
        { label: 'Verification', detail: '3 browsers' },
        { label: 'Release', detail: 'verified package, then npm' },
      ],
    },
    terminal: [
      '$ qa360 run -- npx playwright test',
      '🧪 Suite',
      '   command: npx playwright test',
      '   tool:    playwright 1.57.0 (package.json)',
      '   sealed:  2 passed · 1 skipped · 0 failed — 3 tests sealed (playwright-json)',
    ],
    media: [],
    nextSteps: [
      'Re-enable linting in CI, paused while the ESLint configuration is fixed',
      'Tag v3.0.0 and re-enable publishing to npm',
      'Make the repository public',
    ],
  },
  senbimo: {
    slug: 'senbimo',
    name: 'SenBimo',
    pitch: 'A Senegalese housing platform: short-term rentals and long-term property management in one product.',
    badge: { label: 'In production', tone: 'pass' },
    proof: '214 Vitest files, 42 pgTAP files and about twenty Playwright E2E journeys, run on every PR.',
    stack: ['Next.js 16', 'TypeScript', 'Supabase Postgres', 'Vercel', 'Playwright'],
    period: 'Since August 2026',
    role: 'Founder: product, development, QA and operations',
    repo: { visibility: 'private', license: 'Proprietary license' },
    links: [{ label: 'senbimo.com', href: 'https://senbimo.com' }],
    problem:
      'Booking a stay or handing over a property for management takes trust: protected contact details, traceable payments, signed documents. SenBimo brings travellers, hosts, owners and tenants into a single journey, from booking to lease.',
    features: [
      'Short-term rentals: search, quote, booking by code, check-in, reviews and disputes',
      'Passwordless customer area, with a code sent by email',
      'Host area: listings, photos and video, iCal calendar synced every 30 minutes',
      'In-app messaging that masks contact details and blocks scam attempts',
      'Property management: mandate, application, generated lease signed online through the Ytosign API, deposit, payouts',
      'Back office: settings and flags without redeploying, monitoring cockpit, two-factor authentication for the team',
    ],
    architecture: [
      { label: 'Browser' },
      { label: 'Next.js 16', detail: 'Vercel, Paris' },
      { label: 'API', detail: 'service role' },
      { label: 'Postgres', detail: 'Supabase, RLS locked' },
    ],
    architectureNote:
      'A monolith split into business modules. Only the API talks to the database; status changes go through SQL engines, and the events, ledger_entries and audit_log tables are append-only.',
    quality: [
      {
        title: 'Tests',
        items: [
          '214 Vitest files, including 52 integration tests against a real database',
          '42 pgTAP files: schema, transitions, immutability, RLS, scheduled jobs',
          'About twenty Playwright E2E journeys, with and without JavaScript, on a 360 px mobile screen and by keyboard',
          'A fake Ytosign service to test the e-signature integration',
        ],
      },
      {
        title: 'Observability',
        items: [
          '/api/health checks the configuration → PostgREST → settings chain',
          'Hourly health check that alerts the team, with a pg_cron fallback',
          'Event log and monitoring cockpit',
        ],
      },
      {
        title: 'Security',
        items: [
          'HSTS, X-Frame-Options DENY, strict CSP on leases and guarantee deeds',
          'Rate limiting, captcha, two-factor authentication, one-time codes',
          'Authenticated scheduled jobs, signed webhooks',
        ],
      },
    ],
    pipeline: {
      title: 'CI pipeline (GitHub Actions, on every PR)',
      steps: [
        { label: 'Lint' },
        { label: 'Typecheck' },
        { label: 'Database reset', detail: 'pinned Supabase CLI' },
        { label: 'pgTAP' },
        { label: 'Vitest' },
        { label: 'Build' },
        { label: 'E2E', detail: 'on next start' },
        { label: 'Deploy', detail: 'senbimo.com, from main' },
      ],
    },
    media: [],
    nextSteps: ['Public launch, planned for December 2026', 'Add application error tracking on top of the health checks'],
  },
  ytosign: {
    slug: 'ytosign',
    name: 'Ytosign',
    pitch: 'Self-hostable e-signature: signers need neither an account nor an app, just a link and a code sent by email.',
    badge: { label: 'Apache-2.0 license', tone: 'info' },
    proof: 'Multi-arch Docker image started and checked (/healthz) in CI before every release.',
    stack: ['Next.js 16', 'PostgreSQL 18', 'Drizzle ORM', 'Docker', 'Playwright'],
    period: 'Since October 2026',
    role: 'Founder: design, development, testing and packaging',
    repo: { visibility: 'private', license: 'Apache-2.0 license' },
    links: [{ label: 'ytosign.com', href: 'https://ytosign.com' }],
    problem:
      'Online signature services require an account, a subscription and third-party hosting. Ytosign runs on your own server from a single Docker image and produces an evidence file anyone can verify. Target level: simple electronic signature with an evidence file.',
    features: [
      'Sequential or parallel signing workflows: signers, approvers, people in copy; reminders, cancellation, reasoned refusal',
      'Field placement on the PDF, by mouse or keyboard, rotated pages included',
      'Mobile-first signing: draw or type, one-time code valid for 10 minutes, 5 attempts',
      'Append-only audit log, SHA-256 hash-chained and protected by PostgreSQL triggers',
      'Evidence certificate with a QR code, PKCS#7 seal and public PDF verification',
      'REST API described in OpenAPI 3.1, HMAC-signed webhooks, white label, FR and EN interface',
    ],
    architecture: [
      { label: 'Signer', detail: 'link + code' },
      { label: 'Next.js 16', detail: 'single Node process' },
      { label: 'PostgreSQL 18' },
      { label: 'Disk', detail: 'documents, seal' },
    ],
    architectureNote:
      'A single Node process, one PostgreSQL database and files on disk. The business logic lives in src/server (signing ceremony, audit, PDF, API, webhooks); webhook delivery starts with the application.',
    quality: [
      {
        title: 'Tests',
        items: [
          'Vitest against a real PostgreSQL (32 files), each in its own throwaway database',
          'The API contract, the OpenAPI file and the API guide are checked by the tests',
          '10 Playwright specs using the Page Object Model, on desktop Chrome and Pixel 7',
        ],
      },
      {
        title: 'Security',
        items: [
          'Threat model published in SECURITY.md, with a private disclosure process',
          'scrypt password hashing, 256-bit tokens stored hashed, CSRF protection',
          'Image runs as non-root, sensitive files in 0600, no CORS',
        ],
      },
      {
        title: 'Observability',
        items: [
          '/healthz returns 200 or 503 depending on configuration and database',
          'External monitoring and alerting provided by kalmqa-lab',
        ],
      },
    ],
    pipeline: {
      title: 'CI pipeline (GitHub Actions)',
      steps: [
        { label: 'Typecheck + ESLint' },
        { label: 'Vitest', detail: 'PostgreSQL service' },
        { label: 'Playwright' },
        { label: 'Docker image', detail: 'amd64 and arm64' },
        { label: 'Empty-start check', detail: '/healthz, non-root' },
        { label: 'Release', detail: 'ghcr.io, by digest' },
      ],
    },
    media: [],
    nextSteps: [
      'Tag a first version (0.1.0 was released without a tag)',
      'Add a code coverage threshold in CI',
      'Make the repository public',
    ],
  },
  'kalmqa-lab': {
    slug: 'kalmqa-lab',
    name: 'kalmqa-lab',
    pitch: 'An infrastructure-as-code lab that deploys, monitors and backs up a real production application: Ytosign.',
    badge: { label: 'IaC lab · public repository', tone: 'pass' },
    proof: 'Fault injection: the alert fires in about 80 seconds, and every drill is documented step by step.',
    stack: ['Terraform', 'GCP', 'Docker Compose', 'Prometheus', 'Grafana'],
    period: 'Since November 2026',
    role: 'Design, provisioning, monitoring and operations',
    repo: { visibility: 'public', license: 'License not specified', url: 'https://github.com/xyqotech/kalmqa-lab' },
    links: [
      { label: 'Code on GitHub', href: 'https://github.com/xyqotech/kalmqa-lab' },
      { label: 'ytosign.com, the monitored application', href: 'https://ytosign.com' },
    ],
    problem:
      'Deploying an application is not enough: you need to know it is down before users do, and be able to restore it. kalmqa-lab makes all of that reproducible, and supports KalmQA, a free training on test automation and DevOps.',
    features: [
      'Terraform on GCP: VPC network, firewall limited to ports 80 and 443, SSH through IAP, static IP, e2-small VM in Belgium',
      'Caddy with automatic HTTPS: only the proxy is exposed, Grafana and Prometheus go through an SSH tunnel',
      '10 Prometheus rules: application down or slow, database down, saturated connections, disk, memory, late backup',
      'Two Grafana dashboards provisioned as files; a PostgreSQL monitoring account with no access to the data',
      'Nightly backup (database and documents) to a write-only bucket, 30-day retention, and a restore drill script',
      'External Cloud Monitoring probe every 5 minutes, with email alerting',
    ],
    architecture: [
      { label: 'Internet' },
      { label: 'Caddy', detail: 'HTTPS' },
      { label: 'Ytosign + PostgreSQL', detail: 'Docker Compose' },
      { label: 'Prometheus', detail: 'Alertmanager, email' },
      { label: 'Grafana', detail: 'SSH tunnel' },
    ],
    architectureNote:
      "A single VM hosts the Compose stack. Ytosign's image is pinned by a sha- tag: deploying means changing that tag in a commit. Every tool version is pinned.",
    quality: [
      {
        title: 'Validation by fault injection',
        items: [
          'Application stopped: the probe fails at 12 seconds, the alert fires at 79 seconds',
          'Database stopped: /healthz turns 503, the alert fires at 80 seconds',
          'Real signature in production: PDF fingerprint verified, 16 chained log events',
        ],
      },
      {
        title: 'Security',
        items: [
          'No secret in the repository: only .example files',
          'Minimal open ports, SSH through IAP',
          'Least privilege: the server can only write to the backup bucket',
        ],
      },
    ],
    pipeline: {
      title: 'Deployment (manual today)',
      steps: [
        { label: 'Commit the sha- tag' },
        { label: 'terraform apply' },
        { label: 'docker compose up', detail: 'on the VM' },
        { label: 'Check', detail: '/healthz and alerts' },
      ],
    },
    media: [],
    nextSteps: [
      'Automate deployment in GitHub Actions (the workflows folder is still empty)',
      'Add automated infrastructure checks: terraform validate and alert rule checks',
    ],
  },
  'contract-reader': {
    slug: 'contract-reader',
    name: 'Contract Reader',
    pitch:
      'AI analysis of PDF contracts: parties, obligations, financials, risks and GDPR compliance, delivered as a "Board-Ready" report.',
    badge: { label: 'Prototype · demo paused', tone: 'warn' },
    proof: 'PDF contract → GPT-4o-mini analysis → server-generated PDF report.',
    stack: ['Next.js 14', 'FastAPI', 'OpenAI', 'reportlab', 'Render'],
    period: '2025',
    role: 'Design and development, front end and back end',
    repo: { visibility: 'private', license: 'Proprietary license' },
    links: [],
    problem:
      'Reading a contract to extract what matters takes time and expertise. Contract Reader produces a structured summary in seconds, ready to present to a board.',
    features: [
      'Drag-and-drop upload, Safari and iOS compatible, with step-by-step progress',
      'Text extraction (PyPDF2) and structured analysis by GPT-4o-mini against a dedicated schema',
      'Summary: purpose, parties, obligations on both sides, financial clauses, risks, GDPR',
      'Server-generated PDF report (reportlab), with an in-browser fallback (jsPDF)',
      'No database: the analysis is computed on demand',
    ],
    architecture: [
      { label: 'Browser' },
      { label: 'Next.js 14', detail: 'Vercel' },
      { label: 'FastAPI', detail: 'Render' },
      { label: 'OpenAI', detail: 'gpt-4o-mini' },
    ],
    architectureNote:
      'The front end sends the PDF to the API; the back end extracts the text, queries the model, then returns a JSON summary and the address of the PDF report.',
    quality: [
      {
        title: 'What exists',
        items: [
          'Manual integration scripts against /health and the analysis endpoint',
          'Git history purged of secrets (BFG) and a hardened .gitignore',
          'API restricted to PDF files',
        ],
      },
      {
        title: 'What is missing',
        items: ['No automated tests and no CI', 'The hosted back end is suspended today: the demo is paused'],
      },
    ],
    pipeline: {
      title: 'Delivery',
      steps: [
        { label: 'GitHub push' },
        { label: 'Vercel', detail: 'front end' },
        { label: 'Render', detail: 'back end, /health check' },
      ],
    },
    media: [],
    nextSteps: [
      'Restart the back end and fix the sample contract',
      'Add API tests and E2E journeys, then a CI',
      'Remove the "demo paused" banner',
    ],
  },
};
```

- [ ] **Étape 4 : `content/index.ts`, version complète**

```ts
import type { Locale } from '../lib/i18n';
import type { HomeContent, Project, ProjectSlug } from './types';
import { projectSlugs } from './types';
import { homeFr } from './home.fr';
import { homeEn } from './home.en';
import { projectsFr } from './projects.fr';
import { projectsEn } from './projects.en';

const home: Record<Locale, HomeContent> = { fr: homeFr, en: homeEn };
const projects: Record<Locale, Record<ProjectSlug, Project>> = { fr: projectsFr, en: projectsEn };

export function getHome(locale: Locale): HomeContent {
  return home[locale];
}

export function getProject(locale: Locale, slug: ProjectSlug): Project {
  return projects[locale][slug];
}

export function getProjects(locale: Locale): Project[] {
  return projectSlugs.map((slug) => projects[locale][slug]);
}

export function isProjectSlug(value: string): value is ProjectSlug {
  return (projectSlugs as readonly string[]).includes(value);
}
```

- [ ] **Étape 5 : vérifier**

```bash
npm run test:unit
npm run typecheck
```

Attendu : tous les tests unitaires passent, y compris les 8 de `projects.spec.ts`.

- [ ] **Étape 6 : commit**

```bash
git add content/projects.fr.ts content/projects.en.ts content/index.ts tests/unit/projects.spec.ts
git commit -m "feat(portfolio): contenus FR/EN des 5 études de cas

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Tâche 4 : thème, mises en page, routage et bannière Contract Reader

**Fichiers :**
- Modifier : `tailwind.config.js`, `app/layout.tsx`, `.eslintrc.json`, `next.config.js`
- Créer : `middleware.ts`, `app/not-found.tsx`, `app/[locale]/layout.tsx`, `app/[locale]/page.tsx` (version minimale, complétée en tâche 5), `app/[locale]/not-found.tsx`, `app/contract-reader/layout.tsx`, `app/contract-reader/DemoPausedBanner.tsx`, `components/portfolio/SiteHeader.tsx`, `components/portfolio/LanguageSwitch.tsx`, `components/portfolio/SiteFooter.tsx`
- Supprimer : `app/page.tsx`
- Test : `tests/e2e/routing.spec.ts`

**Interfaces :**
- Consomme : `pickLocale`, `isLocale`, `locales`, `switchLocalePath` et `Locale` (tâche 1) ; `getHome` (tâches 2 et 3) ; `LINKEDIN_URL` et `GITHUB_ORG_URL` (tâche 2).
- Produit :
  - classes Tailwind `console-*` (couleurs) et `font-code` ;
  - `SiteHeader({ locale, content })`, `LanguageSwitch({ current, label })`, `SiteFooter({ content })` ;
  - la page `/[locale]` existe (minimale).

- [ ] **Étape 1 : écrire le test E2E de routage (il doit échouer)**

`tests/e2e/routing.spec.ts` :

```ts
import { test, expect } from '@playwright/test';

function pathOf(location: string | undefined): string {
  return new URL(location ?? '', 'http://localhost').pathname;
}

test.describe('redirection de la racine selon Accept-Language', () => {
  const cases: [string, string][] = [
    ['de-DE,de;q=0.9', '/fr'],
    ['fr-FR,fr;q=0.9,en;q=0.8', '/fr'],
    ['en-US,en;q=0.9,fr;q=0.8', '/en'],
  ];
  for (const [header, expected] of cases) {
    test(`${header} → ${expected}`, async ({ request }) => {
      const response = await request.get('/', { maxRedirects: 0, headers: { 'Accept-Language': header } });
      expect(response.status()).toBe(307);
      expect(pathOf(response.headers()['location'])).toBe(expected);
    });
  }
});

test('/fr et /en répondent, avec la bonne langue de document', async ({ page }) => {
  for (const locale of ['fr', 'en']) {
    const response = await page.goto(`/${locale}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
  }
});

test('une langue inconnue renvoie 404', async ({ request }) => {
  expect((await request.get('/de')).status()).toBe(404);
});

test('le sélecteur de langue bascule /fr → /en', async ({ page }) => {
  await page.goto('/fr');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test.describe('non-régression de la démo Contract Reader', () => {
  test('/contract-reader répond et affiche le bandeau « démo en pause »', async ({ page }) => {
    const response = await page.goto('/contract-reader');
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    const banner = page.getByRole('status');
    await expect(banner).toContainText('Démo momentanément indisponible');
    await expect(banner.getByRole('link')).toHaveAttribute('href', '/fr/projects/contract-reader');
  });

  test("l'API du contrat d'exemple répond toujours", async ({ request }) => {
    expect((await request.get('/api/sample-contract')).status()).toBe(200);
  });
});
```

Lancer : `npm run test:e2e -- routing.spec.ts`
Attendu : ÉCHEC. `/` renvoie 200 au lieu de 307, `/fr` renvoie 404 et la bannière est absente.

- [ ] **Étape 2 : thème Tailwind**

Remplacer `tailwind.config.js` :

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        console: {
          bg: '#0b1424',
          surface: '#13213a',
          line: '#22324f',
          text: '#e6f6fb',
          muted: '#9fc0d4',
          accent: '#22c3d6',
          'accent-ink': '#04212b',
          blue: '#0a6fc2',
          pass: '#5fd3b5',
          warn: '#f2b45c',
          fail: '#f87171',
        },
      },
      // Clé dédiée : ne modifie pas la police « mono » utilisée par /contract-reader.
      fontFamily: {
        code: ['var(--font-code)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
```

- [ ] **Étape 3 : racine transparente, 404 global et mise en page de Contract Reader**

Remplacer `app/layout.tsx` :

```tsx
import type { ReactNode } from 'react';
import './globals.css';

// Racine « transparente » (schéma next-intl) : /[locale], /contract-reader et not-found
// posent chacun leur propre <html>.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
```

Créer `app/not-found.tsx` :

```tsx
import Link from 'next/link';

export default function RootNotFound() {
  return (
    <html lang="fr">
      <body className="grid min-h-screen place-items-center bg-console-bg text-console-text">
        <main className="max-w-md px-4 text-center">
          <p className="text-console-warn">404 · inconclusive</p>
          <h1 className="mt-2 text-2xl font-semibold">Page introuvable · Page not found</h1>
          <p className="mt-6 flex justify-center gap-6">
            <Link href="/fr" className="underline">
              Accueil (FR)
            </Link>
            <Link href="/en" className="underline" lang="en">
              Home (EN)
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
```

Créer `app/contract-reader/DemoPausedBanner.tsx` :

```tsx
import Link from 'next/link';

export default function DemoPausedBanner() {
  return (
    <div role="status" className="bg-amber-100 px-4 py-3 text-center text-sm text-amber-950">
      <strong>Démo momentanément indisponible.</strong> Le service d&apos;analyse est en pause.{' '}
      <Link href="/fr/projects/contract-reader" className="font-semibold underline">
        Voir l&apos;étude de cas
      </Link>
    </div>
  );
}
```

Créer `app/contract-reader/layout.tsx` (il reprend les métadonnées et `themes.css` de l'ancienne racine) :

```tsx
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../styles/themes.css';
import DemoPausedBanner from './DemoPausedBanner';

export const metadata: Metadata = {
  title: 'Contract Reader · Xyqo.ai',
  description: "Prototype d'analyse de contrats PDF par l'IA. Démo momentanément indisponible.",
  icons: { icon: '/favicon.ico' },
};

export default function ContractReaderLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <DemoPausedBanner />
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Étape 4 : composants de structure**

`components/portfolio/LanguageSwitch.tsx` :

```tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, switchLocalePath, type Locale } from '@/lib/i18n';

const names: Record<Locale, string> = { fr: 'Français', en: 'English' };

export default function LanguageSwitch({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname() ?? `/${current}`;
  return (
    <nav aria-label={label}>
      <ul className="flex gap-1 font-code text-xs">
        {locales.map((locale) => (
          <li key={locale}>
            {locale === current ? (
              <span
                aria-current="true"
                aria-label={names[locale]}
                className="block rounded bg-console-surface px-2 py-1 text-console-accent"
              >
                {locale.toUpperCase()}
              </span>
            ) : (
              <Link
                href={switchLocalePath(pathname, locale)}
                hrefLang={locale}
                lang={locale}
                aria-label={names[locale]}
                className="block rounded px-2 py-1 text-console-muted hover:text-console-text"
              >
                {locale.toUpperCase()}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

`components/portfolio/SiteHeader.tsx` :

```tsx
import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import type { HomeContent } from '@/content/types';
import LanguageSwitch from './LanguageSwitch';

export default function SiteHeader({ locale, content }: { locale: Locale; content: HomeContent }) {
  const { nav } = content;
  const links = [
    { href: `/${locale}#projects`, label: nav.projects },
    { href: `/${locale}#expertise`, label: nav.expertise },
    { href: `/${locale}#career`, label: nav.career },
    { href: `/${locale}#contact`, label: nav.contact },
  ];
  return (
    <header className="sticky top-0 z-20 border-b border-console-line bg-console-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href={`/${locale}`} className="flex items-center gap-2 font-semibold">
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded-sm bg-console-accent" />
          Bassirou Diop <span className="text-console-muted">· XYQO</span>
        </Link>
        <nav aria-label={nav.menuLabel} className="hidden md:block">
          <ul className="flex gap-6 text-sm text-console-muted">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-console-text">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitch current={locale} label={nav.languageLabel} />
      </div>
    </header>
  );
}
```

`components/portfolio/SiteFooter.tsx` (le logo PNG a un fond clair, d'où la pastille blanche, spec §6) :

```tsx
import Image from 'next/image';
import type { HomeContent } from '@/content/types';
import { GITHUB_ORG_URL, LINKEDIN_URL } from '@/content/shared';

export default function SiteFooter({ content }: { content: HomeContent }) {
  return (
    <footer className="border-t border-console-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-console-muted md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-white px-2 py-1">
            <Image src="/logo.png" alt="Xyqo.ai" width={112} height={48} />
          </span>
          <span>{content.footer.tagline}</span>
        </div>
        <ul className="flex gap-4">
          <li>
            <a href={LINKEDIN_URL} className="hover:text-console-text">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={GITHUB_ORG_URL} className="hover:text-console-text">
              GitHub
            </a>
          </li>
        </ul>
        <p>© 2026 Bassirou Diop · {content.footer.rights}</p>
      </div>
    </footer>
  );
}
```

- [ ] **Étape 5 : mise en page `[locale]`, accueil minimal, 404 interne, middleware**

`app/[locale]/layout.tsx` :

```tsx
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { isLocale, locales } from '@/lib/i18n';
import { getHome } from '@/content';
import SiteHeader from '@/components/portfolio/SiteHeader';
import SiteFooter from '@/components/portfolio/SiteFooter';

const sans = Inter({ subsets: ['latin'], display: 'swap' });
const code = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-code' });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const home = getHome(params.locale);
  return { title: home.meta.title, description: home.meta.description, icons: { icon: '/favicon.ico' } };
}

export default function LocaleLayout({ children, params }: { children: ReactNode; params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const home = getHome(locale);
  return (
    <html lang={locale} className={code.variable}>
      <body className={`${sans.className} min-h-screen bg-console-bg text-console-text antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded focus:bg-console-accent focus:px-4 focus:py-2 focus:text-console-accent-ink"
        >
          {home.nav.skipToContent}
        </a>
        <SiteHeader locale={locale} content={home} />
        <main id="main">{children}</main>
        <SiteFooter content={home} />
      </body>
    </html>
  );
}
```

`app/[locale]/page.tsx`, en version minimale (la tâche 5 la remplace) :

```tsx
import { notFound } from 'next/navigation';
import { getHome } from '@/content';
import { isLocale } from '@/lib/i18n';

export default function HomePage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const home = getHome(params.locale);
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h1 className="text-4xl font-semibold">{home.hero.name}</h1>
    </section>
  );
}
```

`app/[locale]/not-found.tsx` :

```tsx
import Link from 'next/link';

export default function LocaleNotFound() {
  return (
    <section className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="font-code text-console-warn">404 · inconclusive</p>
      <h1 className="mt-2 text-2xl font-semibold">Page introuvable · Page not found</h1>
      <p className="mt-6 flex justify-center gap-6">
        <Link href="/fr" className="underline">
          Accueil (FR)
        </Link>
        <Link href="/en" className="underline" lang="en">
          Home (EN)
        </Link>
      </p>
    </section>
  );
}
```

`middleware.ts` (à la racine du repo) :

```ts
import { NextResponse, type NextRequest } from 'next/server';
import { pickLocale } from './lib/i18n';

// Ne traite que « / » : /contract-reader, /api, /_next et les fichiers statiques ne passent jamais ici.
export function middleware(request: NextRequest) {
  const locale = pickLocale(request.headers.get('accept-language'));
  return NextResponse.redirect(new URL(`/${locale}`, request.url), 307);
}

export const config = { matcher: ['/'] };
```

- [ ] **Étape 6 : retirer l'ancienne page d'accueil et élargir le lint**

```bash
git rm app/page.tsx
```

Dans `.eslintrc.json`, retirer la ligne `"app/page.tsx",` de `ignorePatterns`.

Dans `next.config.js`, remplacer `dirs: ['app', 'lib', 'tests'],` par :

```js
    dirs: ['app', 'components', 'content', 'lib', 'tests'],
```

- [ ] **Étape 7 : vérifier**

```bash
npm run test:e2e -- routing.spec.ts
npm run lint
npm run typecheck
npm run build
```

Attendu :
- `routing.spec.ts` : tous les tests passent, en desktop et en mobile.
- `lint` et `typecheck` sans erreur.
- `build` réussi ; la liste des routes contient `/[locale]` (`/fr`, `/en`), `/contract-reader` et `ƒ Middleware`.

- [ ] **Étape 8 : commit**

```bash
git add tailwind.config.js app/layout.tsx app/not-found.tsx "app/[locale]/layout.tsx" "app/[locale]/page.tsx" "app/[locale]/not-found.tsx" app/contract-reader/layout.tsx app/contract-reader/DemoPausedBanner.tsx components/portfolio/SiteHeader.tsx components/portfolio/LanguageSwitch.tsx components/portfolio/SiteFooter.tsx middleware.ts .eslintrc.json next.config.js tests/e2e/routing.spec.ts
git commit -m "feat(portfolio): routage bilingue, thème console et bandeau « démo en pause » sur Contract Reader

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Tâche 5 : page d'accueil complète

**Fichiers :**
- Créer : `components/portfolio/Section.tsx`, `components/portfolio/StatusBadge.tsx`, `components/portfolio/Hero.tsx`, `components/portfolio/ProjectCard.tsx`, `components/portfolio/ExpertiseSection.tsx`, `components/portfolio/CareerSection.tsx`, `components/portfolio/RecommendationsSection.tsx`, `components/portfolio/ContactSection.tsx`
- Modifier : `app/[locale]/page.tsx` (version complète)
- Test : `tests/e2e/home.spec.ts`

**Interfaces :**
- Consomme : `getHome` et `getProjects` (tâche 3) ; `recommendations`, `CONTACT_EMAIL`, `CV_FR_PATH`, `LINKEDIN_URL`, `LINKEDIN_RECOMMENDATIONS_URL`, `GITHUB_ORG_URL` et `SITE_URL` (tâche 2) ; `formatMonthYear` (tâche 2).
- Produit :
  - `Section({ id, title, intro?, children })` ;
  - `StatusBadge({ label, tone })`, réutilisé en tâche 6 ;
  - les ancres `#projects`, `#expertise`, `#career`, `#recommendations`, `#contact`, `#contact-job` et `#contact-mission`.

- [ ] **Étape 1 : écrire le test E2E (il doit échouer)**

`tests/e2e/home.spec.ts` :

```ts
import { test, expect } from '@playwright/test';
import { getHome, getProjects } from '../../content';
import { locales } from '../../lib/i18n';

for (const locale of locales) {
  const home = getHome(locale);

  test.describe(`accueil ${locale}`, () => {
    test('en-tête : nom, titre, promesse et 4 chiffres sourcés', async ({ page }) => {
      await page.goto(`/${locale}`);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(home.hero.name);
      const hero = page.locator('section[aria-labelledby="hero-title"]');
      await expect(hero).toContainText(home.hero.title);
      await expect(hero).toContainText(home.hero.promise);
      for (const metric of home.hero.metrics) {
        await expect(hero).toContainText(metric.value);
        await expect(hero).toContainText(metric.source);
      }
    });

    test("les deux appels à l'action mènent au contact", async ({ page }) => {
      await page.goto(`/${locale}`);
      await page.getByRole('link', { name: home.hero.ctaJob }).click();
      await expect(page).toHaveURL(/#contact-job$/);
      await expect(page.locator('#contact-job')).toBeInViewport();
      await page.goto(`/${locale}`);
      await page.getByRole('link', { name: home.hero.ctaMission }).click();
      await expect(page).toHaveURL(/#contact-mission$/);
      await expect(page.locator('#contact-mission')).toBeInViewport();
    });

    test("5 cartes de réalisations, dans l'ordre, vers leur étude de cas", async ({ page }) => {
      await page.goto(`/${locale}`);
      const cards = page.locator('#projects article');
      await expect(cards).toHaveCount(5);
      for (const [index, project] of getProjects(locale).entries()) {
        const card = cards.nth(index);
        await expect(card.getByRole('heading')).toHaveText(project.name);
        await expect(card).toContainText(project.badge.label);
        await expect(card.getByRole('link')).toHaveAttribute('href', `/${locale}/projects/${project.slug}`);
      }
    });

    test('expertise, parcours, recommandations et contact sont présents', async ({ page }) => {
      await page.goto(`/${locale}`);
      for (const id of ['expertise', 'career', 'recommendations', 'contact']) {
        await expect(page.locator(`#${id}`)).toBeVisible();
      }
      await expect(page.locator('#career ol > li')).toHaveCount(home.career.entries.length);
      await expect(page.locator('#recommendations figure')).toHaveCount(4);
      await expect(page.locator('#contact a[href="mailto:support@xyqo.ai"]').first()).toBeVisible();
      await expect(page.locator('body')).not.toContainText('+33');
    });

    test('aucune erreur dans la console', async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(`/${locale}`);
      await page.waitForLoadState('networkidle');
      expect(errors).toEqual([]);
    });
  });
}

test("JSON-LD Person présent sur l'accueil", async ({ page }) => {
  await page.goto('/fr');
  const raw = await page.locator('script[type="application/ld+json"]').textContent();
  const data = JSON.parse(raw ?? '{}');
  expect(data['@type']).toBe('Person');
  expect(data.name).toBe('Bassirou Diop');
  expect(data.sameAs).toContain('https://www.linkedin.com/in/diopbassirou/');
});
```

Lancer : `npm run test:e2e -- home.spec.ts`
Attendu : ÉCHEC (section `hero-title` introuvable, aucune carte).

- [ ] **Étape 2 : composants simples**

`components/portfolio/Section.tsx` :

```tsx
import type { ReactNode } from 'react';

export default function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
      <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight">
        {title}
      </h2>
      {intro ? <p className="mt-3 max-w-3xl text-console-muted">{intro}</p> : null}
      <div className="mt-10">{children}</div>
    </section>
  );
}
```

`components/portfolio/StatusBadge.tsx` :

```tsx
import type { Tone } from '@/content/types';

const styles: Record<Tone, string> = {
  pass: 'bg-emerald-950 text-console-pass',
  info: 'bg-sky-950 text-sky-200',
  warn: 'bg-amber-950 text-console-warn',
};

export default function StatusBadge({ label, tone }: { label: string; tone: Tone }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded px-2 py-1 font-code text-xs ${styles[tone]}`}>
      <span aria-hidden="true">●</span>
      {label}
    </span>
  );
}
```

- [ ] **Étape 3 : en-tête et cartes de projets**

`components/portfolio/Hero.tsx` :

```tsx
import type { HomeContent } from '@/content/types';

export default function Hero({ content }: { content: HomeContent }) {
  const { hero } = content;
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-6xl px-4 pb-16 pt-20">
      <p className="font-code text-sm text-console-pass">{hero.terminalLine}</p>
      <h1 id="hero-title" className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
        {hero.name}
      </h1>
      <p className="mt-3 text-console-muted">{hero.title}</p>
      <p className="mt-8 max-w-3xl text-2xl leading-snug md:text-3xl">{hero.promise}</p>
      <dl className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {hero.metrics.map((metric) => (
          <div key={metric.label} className="rounded-lg border border-console-line bg-console-surface p-4">
            <dt className="text-sm text-console-muted">{metric.label}</dt>
            <dd className="mt-1 text-2xl font-semibold text-console-accent">{metric.value}</dd>
            <dd className="mt-2 text-xs text-console-muted">
              {hero.metricsSourceLabel} {metric.source}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href="#contact-job"
          className="rounded-md bg-console-accent px-5 py-3 font-semibold text-console-accent-ink hover:bg-cyan-300"
        >
          {hero.ctaJob}
        </a>
        <a
          href="#contact-mission"
          className="rounded-md border border-console-blue px-5 py-3 font-semibold hover:border-console-accent"
        >
          {hero.ctaMission}
        </a>
      </div>
    </section>
  );
}
```

`components/portfolio/ProjectCard.tsx` :

```tsx
import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import type { Project } from '@/content/types';
import StatusBadge from './StatusBadge';

export default function ProjectCard({
  project,
  locale,
  readLabel,
  stackLabel,
}: {
  project: Project;
  locale: Locale;
  readLabel: string;
  stackLabel: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-console-line bg-console-surface p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-xl font-semibold">{project.name}</h3>
        <StatusBadge {...project.badge} />
      </div>
      <p className="mt-3 text-console-muted">{project.pitch}</p>
      <p className="mt-4 border-l-2 border-console-accent pl-3 text-sm">{project.proof}</p>
      <ul aria-label={stackLabel} className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li key={tech} className="rounded bg-console-bg px-2 py-1 font-code text-xs text-console-muted">
            {tech}
          </li>
        ))}
      </ul>
      <Link
        href={`/${locale}/projects/${project.slug}`}
        className="mt-auto inline-flex pt-6 font-semibold text-console-accent hover:underline"
      >
        {readLabel}
        <span className="sr-only"> : {project.name}</span>
        <span aria-hidden="true">&nbsp;→</span>
      </Link>
    </article>
  );
}
```

- [ ] **Étape 4 : sections expertise, parcours, recommandations, contact**

`components/portfolio/ExpertiseSection.tsx` :

```tsx
import type { HomeContent } from '@/content/types';
import Section from './Section';

export default function ExpertiseSection({ content }: { content: HomeContent }) {
  const { expertise } = content;
  return (
    <Section id="expertise" title={expertise.title} intro={expertise.intro}>
      <ul className="grid gap-4 md:grid-cols-2">
        {expertise.pillars.map((pillar) => (
          <li key={pillar.title} className="rounded-xl border border-console-line bg-console-surface p-6">
            <h3 className="font-semibold text-console-accent">{pillar.title}</h3>
            <ul className="mt-3 space-y-1.5 text-console-muted">
              {pillar.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-xl border border-console-accent/40 p-6">
        <h3 className="font-semibold">{expertise.coach.title}</h3>
        <ul className="mt-3 space-y-1.5 text-console-muted">
          {expertise.coach.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
```

`components/portfolio/CareerSection.tsx` :

```tsx
import type { Group, HomeContent } from '@/content/types';
import Section from './Section';

function GroupBlock({ group }: { group: Group }) {
  return (
    <div className="rounded-xl border border-console-line bg-console-surface p-6">
      <h3 className="font-semibold">{group.title}</h3>
      <ul className="mt-3 space-y-1.5 text-console-muted">
        {group.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function CareerSection({ content }: { content: HomeContent }) {
  const { career } = content;
  return (
    <Section id="career" title={career.title}>
      <ol className="relative ml-1.5 border-l border-console-line">
        {career.entries.map((entry) => (
          <li key={`${entry.period}-${entry.org}`} className="pb-10 pl-6">
            <span aria-hidden="true" className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-console-accent" />
            <p className="font-code text-xs text-console-muted">{entry.period}</p>
            <h3 className="mt-1 font-semibold">
              {entry.role} · <span className="text-console-accent">{entry.org}</span>
            </h3>
            <p className="mt-2 max-w-3xl text-console-muted">{entry.summary}</p>
          </li>
        ))}
      </ol>
      <details className="rounded-xl border border-console-line bg-console-surface p-6">
        <summary className="cursor-pointer font-semibold">{career.earlierTitle}</summary>
        <ul className="mt-4 space-y-3">
          {career.earlier.map((entry) => (
            <li key={`${entry.period}-${entry.org}`} className="text-console-muted">
              <span className="font-code text-xs">{entry.period}</span> ·{' '}
              <span className="text-console-text">
                {entry.role}, {entry.org}
              </span>{' '}
              — {entry.summary}
            </li>
          ))}
        </ul>
      </details>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <GroupBlock group={career.education} />
        <GroupBlock group={career.certifications} />
      </div>
    </Section>
  );
}
```

`components/portfolio/RecommendationsSection.tsx` :

```tsx
import type { Locale } from '@/lib/i18n';
import type { HomeContent } from '@/content/types';
import { LINKEDIN_RECOMMENDATIONS_URL, recommendations } from '@/content/shared';
import { formatMonthYear } from '@/lib/format';
import Section from './Section';

export default function RecommendationsSection({ content, locale }: { content: HomeContent; locale: Locale }) {
  const section = content.recommendations;
  return (
    <Section id="recommendations" title={section.title} intro={section.intro}>
      <ul className="grid gap-4 md:grid-cols-2">
        {recommendations.map((r) => (
          <li key={r.name}>
            <figure className="h-full rounded-xl border border-console-line bg-console-surface p-6">
              <blockquote lang={r.lang} className="text-lg leading-relaxed">
                {r.lang === 'fr' ? `« ${r.quote} »` : `“${r.quote}”`}
              </blockquote>
              <figcaption className="mt-4 text-sm text-console-muted">
                <span className="font-semibold text-console-text">{r.name}</span> · {r.headline}, {r.company} ·{' '}
                <time dateTime={r.date}>{formatMonthYear(r.date, locale)}</time>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="mt-6">
        <a href={LINKEDIN_RECOMMENDATIONS_URL} className="font-semibold text-console-accent hover:underline">
          {section.seeAll}
        </a>
      </p>
    </Section>
  );
}
```

`components/portfolio/ContactSection.tsx` :

```tsx
import type { HomeContent } from '@/content/types';
import { CONTACT_EMAIL, CV_FR_PATH, LINKEDIN_URL } from '@/content/shared';
import Section from './Section';

const linkClass =
  'inline-flex rounded-md border border-console-line px-4 py-2 font-semibold hover:border-console-accent hover:text-console-accent';

export default function ContactSection({ content }: { content: HomeContent }) {
  const { contact } = content;
  const email = (
    <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
      <span className="sr-only">{contact.emailLabel} : </span>
      {CONTACT_EMAIL}
    </a>
  );
  return (
    <Section id="contact" title={contact.title} intro={contact.intro}>
      <div className="grid gap-6 md:grid-cols-2">
        <div id="contact-job" className="scroll-mt-24 rounded-xl border border-console-line bg-console-surface p-6">
          <h3 className="text-xl font-semibold">{contact.job.title}</h3>
          <p className="mt-3 text-console-muted">{contact.job.text}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            <li>
              <a href={LINKEDIN_URL} className={linkClass}>
                {contact.linkedin}
              </a>
            </li>
            <li>
              <a href={CV_FR_PATH} className={linkClass} download>
                {contact.cv}
              </a>
            </li>
            <li>{email}</li>
          </ul>
        </div>
        <div id="contact-mission" className="scroll-mt-24 rounded-xl border border-console-line bg-console-surface p-6">
          <h3 className="text-xl font-semibold">{contact.mission.title}</h3>
          <p className="mt-3 text-console-muted">{contact.mission.text}</p>
          <ul className="mt-3 list-inside list-disc space-y-1 text-console-muted">
            {contact.mission.offers.map((offer) => (
              <li key={offer}>{offer}</li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-3">
            <li>{email}</li>
            <li>
              <a href={LINKEDIN_URL} className={linkClass}>
                {contact.linkedin}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
```

- [ ] **Étape 5 : `app/[locale]/page.tsx`, version complète**

```tsx
import { notFound } from 'next/navigation';
import { getHome, getProjects } from '@/content';
import { GITHUB_ORG_URL, LINKEDIN_URL, SITE_URL } from '@/content/shared';
import { isLocale } from '@/lib/i18n';
import Hero from '@/components/portfolio/Hero';
import Section from '@/components/portfolio/Section';
import ProjectCard from '@/components/portfolio/ProjectCard';
import ExpertiseSection from '@/components/portfolio/ExpertiseSection';
import CareerSection from '@/components/portfolio/CareerSection';
import RecommendationsSection from '@/components/portfolio/RecommendationsSection';
import ContactSection from '@/components/portfolio/ContactSection';

export default function HomePage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const home = getHome(locale);
  const projects = getProjects(locale);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: home.hero.name,
    jobTitle: home.hero.title,
    url: `${SITE_URL}/${locale}`,
    sameAs: [LINKEDIN_URL, GITHUB_ORG_URL],
    worksFor: { '@type': 'Organization', name: 'XYQO', url: SITE_URL },
    knowsLanguage: ['fr', 'en'],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Hero content={home} />
      <Section id="projects" title={home.projectsSection.title} intro={home.projectsSection.intro}>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard
                project={project}
                locale={locale}
                readLabel={home.projectsSection.readCaseStudy}
                stackLabel={home.projectsSection.stackLabel}
              />
            </li>
          ))}
        </ul>
      </Section>
      <ExpertiseSection content={home} />
      <CareerSection content={home} />
      <RecommendationsSection content={home} locale={locale} />
      <ContactSection content={home} />
    </>
  );
}
```

- [ ] **Étape 6 : vérifier**

```bash
npm run test:e2e -- home.spec.ts routing.spec.ts
npm run lint
npm run typecheck
```

Attendu : tout passe. Le lien CV (`/cv/bassirou-diop-cv-fr.pdf`) répondra 404 jusqu'à la tâche 7 ; aucun test ne le vérifie avant la tâche 9.

- [ ] **Étape 7 : contrôle visuel**

`npm run dev -- -p 3100`, puis ouvrir `http://localhost:3100/fr` dans le navigateur intégré, en largeur desktop puis mobile (375 px). Vérifier :
- aucun texte qui déborde ;
- les 4 chiffres lisibles ;
- les cartes de même hauteur sur une ligne ;
- la frise alignée.

Corriger les classes si besoin, puis relancer l'étape 6.

- [ ] **Étape 8 : commit**

```bash
git add components/portfolio/Section.tsx components/portfolio/StatusBadge.tsx components/portfolio/Hero.tsx components/portfolio/ProjectCard.tsx components/portfolio/ExpertiseSection.tsx components/portfolio/CareerSection.tsx components/portfolio/RecommendationsSection.tsx components/portfolio/ContactSection.tsx "app/[locale]/page.tsx" tests/e2e/home.spec.ts
git commit -m "feat(portfolio): page d'accueil (en-tête, réalisations, expertise, parcours, recommandations, contact)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Tâche 6 : pages d'étude de cas

**Fichiers :**
- Créer : `components/portfolio/Pipeline.tsx`, `components/portfolio/Terminal.tsx`, `components/portfolio/MediaGallery.tsx`, `components/portfolio/CaseStudy.tsx`, `app/[locale]/projects/[slug]/page.tsx`
- Test : `tests/e2e/projects.spec.ts`

**Interfaces :**
- Consomme : `getHome`, `getProject`, `getProjects` et `isProjectSlug` (tâche 3) ; `StatusBadge` (tâche 5) ; `projectSlugs` (tâche 2).
- Produit :
  - la route `/{locale}/projects/{slug}`, avec les ancres `#problem`, `#built`, `#architecture`, `#quality` et `#next-steps` ;
  - `Pipeline({ steps })`, `Terminal({ lines, caption })`, `MediaGallery({ media, title })`.

- [ ] **Étape 1 : écrire le test E2E (il doit échouer)**

`tests/e2e/projects.spec.ts` :

```ts
import { test, expect } from '@playwright/test';
import { getHome, getProjects } from '../../content';
import { locales } from '../../lib/i18n';

for (const locale of locales) {
  const labels = getHome(locale).caseStudy;
  for (const project of getProjects(locale)) {
    test(`${locale} · ${project.slug}`, async ({ page }) => {
      const response = await page.goto(`/${locale}/projects/${project.slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.name);
      for (const id of ['problem', 'built', 'architecture', 'quality', 'next-steps']) {
        await expect(page.locator(`#${id}`)).toBeVisible();
      }
      await expect(page.locator('#quality')).toContainText(labels.measuredOn);
      await expect(page.locator('#built li')).toHaveCount(project.features.length);

      const hrefs = await page
        .locator('main a[href]')
        .evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href') ?? ''));
      if (project.repo.visibility === 'private') {
        expect(hrefs.filter((href) => href.includes('github.com'))).toEqual([]);
        await expect(page.locator('main')).toContainText(labels.codeOnRequest);
      } else {
        expect(hrefs).toContain(project.repo.url);
      }
      if (project.slug === 'contract-reader') {
        expect(hrefs).not.toContain('/contract-reader');
      }
      if (project.terminal) {
        await expect(page.locator('#quality pre')).toContainText(project.terminal[0]);
      }
    });
  }
}

test('le sélecteur de langue garde la même étude de cas', async ({ page }) => {
  await page.goto('/fr/projects/ytosign');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/projects\/ytosign$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('précédent / suivant bouclent sur les 5 projets', async ({ page }) => {
  const labels = getHome('fr').caseStudy;
  await page.goto('/fr/projects/qa360');
  const nav = page.getByRole('navigation', { name: labels.projectNav });
  await expect(nav.getByRole('link', { name: new RegExp(labels.previous) })).toHaveAttribute(
    'href',
    '/fr/projects/contract-reader',
  );
  await expect(nav.getByRole('link', { name: new RegExp(labels.next) })).toHaveAttribute(
    'href',
    '/fr/projects/senbimo',
  );
});

test('un projet inconnu renvoie 404', async ({ request }) => {
  expect((await request.get('/fr/projects/inconnu')).status()).toBe(404);
});
```

Lancer : `npm run test:e2e -- projects.spec.ts`
Attendu : ÉCHEC, toutes les pages de projet répondent 404.

- [ ] **Étape 2 : composants**

`components/portfolio/Pipeline.tsx` :

```tsx
import type { PipelineStep } from '@/content/types';

export default function Pipeline({ steps }: { steps: PipelineStep[] }) {
  return (
    <ol className="mt-4 flex flex-wrap items-center gap-2 font-code text-sm">
      {steps.map((step, index) => (
        <li key={`${index}-${step.label}`} className="flex items-center gap-2">
          <span className="rounded-md border border-console-line bg-console-surface px-3 py-2">
            <span className="block text-console-text">{step.label}</span>
            {step.detail ? <span className="block text-xs text-console-muted">{step.detail}</span> : null}
          </span>
          {index < steps.length - 1 ? (
            <span aria-hidden="true" className="text-console-accent">
              →
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
```

`components/portfolio/Terminal.tsx` :

```tsx
export default function Terminal({ lines, caption }: { lines: string[]; caption: string }) {
  return (
    <figure className="mt-6 overflow-hidden rounded-lg border border-console-line bg-black/40">
      <div aria-hidden="true" className="flex gap-1.5 border-b border-console-line px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-console-fail" />
        <span className="h-2.5 w-2.5 rounded-full bg-console-warn" />
        <span className="h-2.5 w-2.5 rounded-full bg-console-pass" />
      </div>
      {/* tabIndex : une zone qui défile doit être atteignable au clavier (règle axe scrollable-region-focusable). */}
      <pre tabIndex={0} className="overflow-x-auto p-4 font-code text-sm leading-relaxed text-console-text">
        <code>{lines.join('\n')}</code>
      </pre>
      <figcaption className="border-t border-console-line px-4 py-2 text-xs text-console-muted">{caption}</figcaption>
    </figure>
  );
}
```

`components/portfolio/MediaGallery.tsx` :

```tsx
import Image from 'next/image';
import type { Media } from '@/content/types';

export default function MediaGallery({ media, title }: { media: Media[]; title: string }) {
  if (media.length === 0) return null;
  return (
    <section aria-label={title} className="mt-10 grid gap-6 md:grid-cols-2">
      {media.map((item) => {
        const image = (
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            className="h-auto w-full rounded-lg border border-console-line"
          />
        );
        return (
          <figure key={item.src}>
            {item.href ? <a href={item.href}>{image}</a> : image}
            <figcaption className="mt-2 text-sm text-console-muted">{item.caption}</figcaption>
          </figure>
        );
      })}
    </section>
  );
}
```

`components/portfolio/CaseStudy.tsx` :

```tsx
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Locale } from '@/lib/i18n';
import type { HomeContent, Project } from '@/content/types';
import StatusBadge from './StatusBadge';
import Pipeline from './Pipeline';
import Terminal from './Terminal';
import MediaGallery from './MediaGallery';

function CaseSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-14 scroll-mt-20">
      <h2 id={`${id}-title`} className="text-2xl font-semibold">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const listClass = 'list-inside list-disc space-y-2 text-console-muted';

export default function CaseStudy({
  locale,
  labels,
  project,
  previous,
  next,
}: {
  locale: Locale;
  labels: HomeContent['caseStudy'];
  project: Project;
  previous: Project;
  next: Project;
}) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12">
      <Link href={`/${locale}#projects`} className="text-sm text-console-muted hover:text-console-text">
        {labels.back}
      </Link>

      <header className="mt-6">
        <StatusBadge {...project.badge} />
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{project.name}</h1>
        <p className="mt-3 text-xl text-console-muted">{project.pitch}</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-console-muted">{labels.role}</dt>
            <dd className="mt-1">{project.role}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-console-muted">{labels.period}</dt>
            <dd className="mt-1">{project.period}</dd>
          </div>
        </dl>
        <div className="mt-6">
          <h2 className="sr-only">{labels.links}</h2>
          {project.links.length > 0 ? (
            <ul className="flex flex-wrap gap-3">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex rounded-md border border-console-line px-4 py-2 font-semibold hover:border-console-accent hover:text-console-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          {project.repo.visibility === 'private' ? (
            <p className="mt-3 text-sm text-console-muted">
              {project.repo.license} · {labels.codeOnRequest}
            </p>
          ) : null}
        </div>
      </header>

      <MediaGallery media={project.media} title={labels.media} />

      <CaseSection id="problem" title={labels.problem}>
        <p className="leading-relaxed text-console-muted">{project.problem}</p>
      </CaseSection>

      <CaseSection id="built" title={labels.built}>
        <ul className={listClass}>
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="architecture" title={labels.architecture}>
        <Pipeline steps={project.architecture} />
        <p className="mt-4 leading-relaxed text-console-muted">{project.architectureNote}</p>
        <h3 className="mt-6 font-semibold">{labels.stack}</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded bg-console-surface px-2 py-1 font-code text-xs text-console-muted">
              {tech}
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="quality" title={labels.quality}>
        <p className="font-code text-xs text-console-muted">{labels.measuredOn}</p>
        {project.terminal ? <Terminal lines={project.terminal} caption={labels.terminalCaption} /> : null}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {project.quality.map((group) => (
            <div key={group.title} className="rounded-xl border border-console-line bg-console-surface p-5">
              <h3 className="font-semibold text-console-accent">{group.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-console-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <h3 className="mt-8 font-semibold">{project.pipeline.title}</h3>
        <Pipeline steps={project.pipeline.steps} />
      </CaseSection>

      <CaseSection id="next-steps" title={labels.nextSteps}>
        <ul className={listClass}>
          {project.nextSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </CaseSection>

      <nav aria-label={labels.projectNav} className="mt-16 grid gap-4 sm:grid-cols-2">
        <Link
          href={`/${locale}/projects/${previous.slug}`}
          className="rounded-xl border border-console-line p-5 hover:border-console-accent"
        >
          <span className="block text-xs text-console-muted">{labels.previous}</span>
          <span className="mt-1 block font-semibold">{previous.name}</span>
        </Link>
        <Link
          href={`/${locale}/projects/${next.slug}`}
          className="rounded-xl border border-console-line p-5 text-right hover:border-console-accent"
        >
          <span className="block text-xs text-console-muted">{labels.next}</span>
          <span className="mt-1 block font-semibold">{next.name}</span>
        </Link>
      </nav>

      <aside className="mt-12 rounded-xl border border-console-accent/40 p-6">
        <h2 className="text-xl font-semibold">{labels.ctaTitle}</h2>
        <p className="mt-2 text-console-muted">{labels.ctaText}</p>
        <a
          href={`/${locale}#contact`}
          className="mt-4 inline-flex rounded-md bg-console-accent px-5 py-3 font-semibold text-console-accent-ink hover:bg-cyan-300"
        >
          {labels.ctaButton}
        </a>
      </aside>
    </article>
  );
}
```

- [ ] **Étape 3 : la route**

`app/[locale]/projects/[slug]/page.tsx` :

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getHome, getProject, isProjectSlug } from '@/content';
import { projectSlugs } from '@/content/types';
import { isLocale, locales } from '@/lib/i18n';
import CaseStudy from '@/components/portfolio/CaseStudy';

type Params = { locale: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return locales.flatMap((locale) => projectSlugs.map((slug) => ({ locale, slug })));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  if (!isLocale(params.locale) || !isProjectSlug(params.slug)) return {};
  const project = getProject(params.locale, params.slug);
  return { title: `${project.name} · Bassirou Diop`, description: project.pitch };
}

export default function ProjectPage({ params }: { params: Params }) {
  if (!isLocale(params.locale) || !isProjectSlug(params.slug)) notFound();
  // Affectations directes (pas de déstructuration) : elles conservent le type affiné Locale / ProjectSlug.
  const locale = params.locale;
  const slug = params.slug;
  const index = projectSlugs.indexOf(slug);
  const count = projectSlugs.length;
  const previousSlug = projectSlugs[(index + count - 1) % count] ?? slug;
  const nextSlug = projectSlugs[(index + 1) % count] ?? slug;
  return (
    <CaseStudy
      locale={locale}
      labels={getHome(locale).caseStudy}
      project={getProject(locale, slug)}
      previous={getProject(locale, previousSlug)}
      next={getProject(locale, nextSlug)}
    />
  );
}
```

- [ ] **Étape 4 : vérifier**

```bash
npm run test:e2e -- projects.spec.ts home.spec.ts routing.spec.ts
npm run lint
npm run typecheck
npm run build
```

Attendu :
- tests verts ;
- le build liste 10 pages `/[locale]/projects/[slug]` générées en statique (marquées ●).

- [ ] **Étape 5 : contrôle visuel**

Ouvrir dans le navigateur intégré, en desktop puis en mobile (375 px) :
- `/fr/projects/qa360` (terminal) ;
- `/en/projects/kalmqa-lab` (liens publics) ;
- `/fr/projects/contract-reader` (badge `warn`).

Les étapes du pipeline doivent passer à la ligne proprement sur mobile.

- [ ] **Étape 6 : commit**

```bash
git add components/portfolio/Pipeline.tsx components/portfolio/Terminal.tsx components/portfolio/MediaGallery.tsx components/portfolio/CaseStudy.tsx "app/[locale]/projects/[slug]/page.tsx" tests/e2e/projects.spec.ts
git commit -m "feat(portfolio): pages d'étude de cas (architecture, qualité, pipeline, prochaines étapes)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Tâche 7 : visuels et CV caviardé

**Fichiers :**
- Créer :
  - `public/projects/senbimo/video-poster.webp`, `public/projects/senbimo/cockpit.png`, `public/projects/senbimo/annonce-photos.png`
  - `public/projects/ytosign/accueil.png`, `public/projects/contract-reader/interface.png`
  - `public/cv/bassirou-diop-cv-fr.pdf`
- Modifier : `content/projects.fr.ts`, `content/projects.en.ts` (champs `media` de `senbimo`, `ytosign` et `contract-reader`)
- Test : `tests/e2e/assets.spec.ts`

**Interfaces :**
- Consomme : `Media` (tâche 2) et `MediaGallery` (tâche 6).
- Produit : des fichiers servis sous `/projects/**` et `/cv/bassirou-diop-cv-fr.pdf`.

- [ ] **Étape 1 : écrire le test (il doit échouer)**

`tests/e2e/assets.spec.ts` :

```ts
import { test, expect } from '@playwright/test';
import { getProjects } from '../../content';
import { CV_FR_PATH } from '../../content/shared';
import { locales } from '../../lib/i18n';

test('le CV caviardé est servi en PDF', async ({ request }) => {
  const response = await request.get(CV_FR_PATH);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
});

test('chaque visuel déclaré existe, avec un texte alternatif', async ({ request }) => {
  for (const locale of locales) {
    for (const project of getProjects(locale)) {
      for (const media of project.media) {
        expect(media.alt.trim(), `${project.slug} ${media.src}`).not.toBe('');
        expect(media.width, media.src).toBeGreaterThan(0);
        expect(media.height, media.src).toBeGreaterThan(0);
        const response = await request.get(media.src);
        expect(response.status(), media.src).toBe(200);
      }
    }
  }
});

test('SenBimo, Ytosign et Contract Reader ont au moins un visuel', () => {
  const projects = getProjects('fr');
  for (const slug of ['senbimo', 'ytosign', 'contract-reader']) {
    expect(projects.find((p) => p.slug === slug)?.media.length ?? 0).toBeGreaterThan(0);
  }
});
```

Lancer : `npm run test:e2e -- assets.spec.ts --project=desktop`
Attendu : ÉCHEC (CV en 404, listes de visuels vides).

- [ ] **Étape 2 : CV caviardé (suppression réelle du texte)**

```bash
python3 -m venv /tmp/cv-venv
/tmp/cv-venv/bin/pip install --quiet pymupdf
mkdir -p public/cv
```

Créer `/tmp/redact_cv.py`. Ce script reste hors du repo et ne contient aucune donnée personnelle : il se repère à l'indicatif `+33` et à l'arobase, qui ne figurent que sur la ligne de contact du CV.

```python
import sys
import fitz  # PyMuPDF

src, dst = sys.argv[1], sys.argv[2]
markers = ["+33", "@"]

doc = fitz.open(src)
hits = 0
for page in doc:
    for marker in markers:
        for rect in page.search_for(marker):
            # Toute la ligne : retire aussi les icônes et le séparateur « | ».
            line = fitz.Rect(page.rect.x0, rect.y0 - 2, page.rect.x1, rect.y1 + 2)
            page.add_redact_annot(line, fill=(1, 1, 1))
            hits += 1
    page.apply_redactions()
doc.set_metadata({})
doc.save(dst, garbage=4, deflate=True)

check = fitz.open(dst)
text = "".join(p.get_text() for p in check)
assert hits >= 2, f"repères trouvés : {hits}"
for marker in markers:
    assert marker not in text, f"fuite : {marker}"
print(f"ok, {hits} zone(s) caviardée(s), {check.page_count} pages")
```

```bash
/tmp/cv-venv/bin/python -I /tmp/redact_cv.py ~/Downloads/CV-Lead-Senior-QA-engineer-AI-Driven.pdf public/cv/bassirou-diop-cv-fr.pdf
```

Attendu : `ok, 2 zone(s) caviardée(s), 5 pages`. Ouvrir chaque page du PDF produit (outil Read avec `pages: "1-5"`) et vérifier à l'œil :
- seule la ligne de contact de la page 5 a disparu ;
- aucun autre contenu n'a été effacé.

- [ ] **Étape 3 : visuels SenBimo**

```bash
mkdir -p public/projects/senbimo
cp ~/senbimo/public/videos/senbimo-30s-poster.webp public/projects/senbimo/video-poster.webp
cp ~/senbimo/e2e/preuves/cockpit-1-a-faire.png public/projects/senbimo/cockpit.png
cp ~/senbimo/e2e/preuves/annonce-1-ecran-photos.png public/projects/senbimo/annonce-photos.png
sips -g pixelWidth -g pixelHeight public/projects/senbimo/*.png public/projects/senbimo/*.webp
```

**Relecture obligatoire** : ouvrir chaque image avec l'outil Read. Une image est rejetée si elle montre l'un de ces éléments :
- un nom, un e-mail ou un téléphone qui ne soit pas manifestement fictif ;
- une URL contenant un jeton ;
- une donnée bancaire.

En cas de rejet, prendre à la place `console-1-cadre.png`, puis `cockpit-2-apercu.png`, et la relire de la même façon. Noter les dimensions affichées par `sips` pour l'étape 6.

- [ ] **Étape 4 : capture de Ytosign**

```bash
mkdir -p public/projects/ytosign
npx playwright screenshot --viewport-size=1280,800 --wait-for-timeout=1500 https://ytosign.com public/projects/ytosign/accueil.png
```

Relire l'image (outil Read) avec les mêmes critères.

- [ ] **Étape 5 : capture de Contract Reader (bandeau visible)**

Dans un autre terminal : `npm run dev -- -p 3100`. Puis :

```bash
mkdir -p public/projects/contract-reader
npx playwright screenshot --viewport-size=1280,800 --wait-for-timeout=2000 http://localhost:3100/contract-reader public/projects/contract-reader/interface.png
```

- [ ] **Étape 6 : déclarer les visuels dans le contenu**

Dans `content/projects.fr.ts`, remplacer `media: [],` :
- **senbimo** :

  ```ts
      media: [
        {
          src: '/projects/senbimo/video-poster.webp',
          alt: 'Image de présentation de la vidéo SenBimo',
          caption: 'Vidéo de présentation (30 s), hébergée sur senbimo.com',
          width: 1294,
          height: 720,
          href: 'https://senbimo.com/videos/senbimo-30s.mp4',
        },
        {
          src: '/projects/senbimo/cockpit.png',
          alt: "Cockpit de l'équipe SenBimo : la liste des actions à traiter",
          caption: 'Cockpit de suivi, capturé par un parcours E2E',
          width: 0,
          height: 0,
        },
        {
          src: '/projects/senbimo/annonce-photos.png',
          alt: "Espace hôte SenBimo : gestion des photos d'une annonce",
          caption: 'Espace hôte, capturé par un parcours E2E',
          width: 0,
          height: 0,
        },
      ],
  ```
- **ytosign** :

  ```ts
      media: [
        {
          src: '/projects/ytosign/accueil.png',
          alt: "Page d'accueil de ytosign.com",
          caption: 'ytosign.com, en production',
          width: 1280,
          height: 800,
        },
      ],
  ```
- **contract-reader** :

  ```ts
      media: [
        {
          src: '/projects/contract-reader/interface.png',
          alt: 'Interface de Contract Reader avec le bandeau « démo momentanément indisponible »',
          caption: "L'interface de dépôt, démo en pause",
          width: 1280,
          height: 800,
        },
      ],
  ```

Dans `content/projects.en.ts`, mêmes `src`, `width`, `height` et `href`, avec ces textes :
- senbimo : alt `SenBimo video poster`, caption `Introduction video (30 s), hosted on senbimo.com` ; alt `SenBimo team cockpit: the list of actions to handle`, caption `Monitoring cockpit, captured by an E2E journey` ; alt `SenBimo host area: managing a listing's photos`, caption `Host area, captured by an E2E journey`.
- ytosign : alt `ytosign.com home page`, caption `ytosign.com, in production`.
- contract-reader : alt `Contract Reader interface with the "demo temporarily unavailable" banner`, caption `The upload interface, demo paused`.

Remplacer les `width: 0, height: 0` par les vraies dimensions relevées à l'étape 3, dans les deux fichiers ; le test de l'étape 1 refuse 0. Si une capture a été remplacée à l'étape 3, adapter son `src`, son `alt` et sa `caption` à ce qu'elle montre.

- [ ] **Étape 7 : vérifier**

```bash
npm run test:unit
npm run test:e2e -- assets.spec.ts projects.spec.ts
npm run typecheck
```

Attendu : tout passe. `projects.spec.ts` confirme qu'aucun lien GitHub n'est apparu.

- [ ] **Étape 8 : commit**

```bash
git add public/cv/bassirou-diop-cv-fr.pdf public/projects/senbimo/video-poster.webp public/projects/senbimo/cockpit.png public/projects/senbimo/annonce-photos.png public/projects/ytosign/accueil.png public/projects/contract-reader/interface.png content/projects.fr.ts content/projects.en.ts tests/e2e/assets.spec.ts
git commit -m "feat(portfolio): visuels des études de cas et CV caviardé (sans téléphone ni e-mail personnel)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

(Si une capture a été remplacée à l'étape 3, adapter les chemins de `git add`.)

---

### Tâche 8 : SEO (hreflang, sitemap, robots, image de partage)

**Fichiers :**
- Créer : `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts`, `app/[locale]/opengraph-image.tsx`
- Modifier : `app/[locale]/layout.tsx` (`generateMetadata`), `app/[locale]/projects/[slug]/page.tsx` (`generateMetadata`)
- Test : `tests/e2e/seo.spec.ts`

**Interfaces :**
- Consomme : `SITE_URL` (tâche 2), `locales` (tâche 1) et `projectSlugs` (tâche 2).
- Produit : `localizedAlternates(pathAfterLocale: string, locale: Locale): NonNullable<Metadata['alternates']>`.

- [ ] **Étape 1 : écrire le test (il doit échouer)**

`tests/e2e/seo.spec.ts` :

```ts
import { test, expect } from '@playwright/test';

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'contrôles HTTP : une seule exécution suffit');
});

test('accueil FR : canonical, hreflang et Open Graph', async ({ page }) => {
  await page.goto('/fr');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.xyqo.ai/fr');
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'https://www.xyqo.ai/en');
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
    'href',
    'https://www.xyqo.ai/fr',
  );
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'fr_FR');
  const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(ogImage).toBeTruthy();
});

test("étude de cas EN : canonical et hreflang vers l'équivalent FR", async ({ page }) => {
  await page.goto('/en/projects/qa360');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.xyqo.ai/en/projects/qa360');
  await expect(page.locator('link[rel="alternate"][hreflang="fr"]')).toHaveAttribute(
    'href',
    'https://www.xyqo.ai/fr/projects/qa360',
  );
  await expect(page).toHaveTitle(/QA360/);
});

test("l'image de partage est une PNG", async ({ request }) => {
  const response = await request.get('/fr/opengraph-image');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('image/png');
});

test('sitemap : 12 URL (2 accueils + 10 études de cas)', async ({ request }) => {
  const response = await request.get('/sitemap.xml');
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body.match(/<loc>/g)?.length).toBe(12);
  expect(body).toContain('https://www.xyqo.ai/en/projects/kalmqa-lab');
});

test('robots.txt annonce le sitemap et ferme /api/', async ({ request }) => {
  const body = await (await request.get('/robots.txt')).text();
  expect(body).toContain('Sitemap: https://www.xyqo.ai/sitemap.xml');
  expect(body).toContain('Disallow: /api/');
});
```

Lancer : `npm run test:e2e -- seo.spec.ts`
Attendu : ÉCHEC (pas de canonical, sitemap en 404).

- [ ] **Étape 2 : `lib/seo.ts`**

```ts
import type { Metadata } from 'next';
import { locales, type Locale } from './i18n';

/** Canonical + hreflang pour une page présente dans les deux langues. `pathAfterLocale` : '' ou '/projects/qa360'. */
export function localizedAlternates(pathAfterLocale: string, locale: Locale): NonNullable<Metadata['alternates']> {
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, `/${l}${pathAfterLocale}`]));
  languages['x-default'] = `/fr${pathAfterLocale}`;
  return { canonical: `/${locale}${pathAfterLocale}`, languages };
}
```

- [ ] **Étape 3 : métadonnées**

Dans `app/[locale]/layout.tsx`, ajouter ces imports :

```tsx
import { SITE_URL } from '@/content/shared';
import { localizedAlternates } from '@/lib/seo';
```

Puis remplacer `generateMetadata` :

```tsx
export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const home = getHome(params.locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: home.meta.title,
    description: home.meta.description,
    alternates: localizedAlternates('', params.locale),
    openGraph: {
      type: 'website',
      siteName: 'Bassirou Diop · XYQO',
      locale: params.locale === 'fr' ? 'fr_FR' : 'en_GB',
      url: `/${params.locale}`,
      title: home.meta.title,
      description: home.meta.description,
    },
    icons: { icon: '/favicon.ico' },
  };
}
```

Dans `app/[locale]/projects/[slug]/page.tsx`, ajouter `import { localizedAlternates } from '@/lib/seo';`, puis remplacer `generateMetadata` :

```tsx
export function generateMetadata({ params }: { params: Params }): Metadata {
  if (!isLocale(params.locale) || !isProjectSlug(params.slug)) return {};
  const project = getProject(params.locale, params.slug);
  const path = `/projects/${params.slug}`;
  return {
    title: `${project.name} · Bassirou Diop`,
    description: project.pitch,
    alternates: localizedAlternates(path, params.locale),
    openGraph: { url: `/${params.locale}${path}`, title: project.name, description: project.pitch },
  };
}
```

- [ ] **Étape 4 : sitemap, robots, image de partage**

`app/sitemap.ts` :

```ts
import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/shared';
import { projectSlugs } from '@/content/types';
import { locales } from '@/lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...projectSlugs.map((slug) => `/projects/${slug}`)];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: new Date('2026-11-29'),
    })),
  );
}
```

`app/robots.ts` :

```ts
import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/shared';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
```

`app/[locale]/opengraph-image.tsx` :

```tsx
import { ImageResponse } from 'next/og';
import { getHome } from '@/content';
import { isLocale, locales } from '@/lib/i18n';

export const alt = 'Bassirou Diop — Lead & Coach QA, SDET QA Architect';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function OpenGraphImage({ params }: { params: { locale: string } }) {
  const home = getHome(isLocale(params.locale) ? params.locale : 'fr');
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: '#0b1424',
          color: '#e6f6fb',
        }}
      >
        <div style={{ fontSize: 28, color: '#22c3d6' }}>xyqo.ai</div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 20 }}>{home.hero.name}</div>
        <div style={{ fontSize: 34, color: '#9fc0d4', marginTop: 12 }}>Lead &amp; Coach QA · SDET QA Architect</div>
        <div style={{ fontSize: 40, marginTop: 44, maxWidth: 1000, lineHeight: 1.25 }}>{home.hero.promise}</div>
      </div>
    ),
    { ...size },
  );
}
```

- [ ] **Étape 5 : vérifier**

```bash
npm run test:e2e -- seo.spec.ts
npm run lint
npm run typecheck
npm run build
```

Attendu : tout passe. Le build liste `/sitemap.xml`, `/robots.txt` et `/[locale]/opengraph-image`.

- [ ] **Étape 6 : commit**

```bash
git add lib/seo.ts app/sitemap.ts app/robots.ts "app/[locale]/opengraph-image.tsx" "app/[locale]/layout.tsx" "app/[locale]/projects/[slug]/page.tsx" tests/e2e/seo.spec.ts
git commit -m "feat(portfolio): SEO bilingue (canonical, hreflang, sitemap, robots, image de partage)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Tâche 9 : accessibilité et liens internes

**Fichiers :**
- Test : `tests/e2e/a11y.spec.ts`, `tests/e2e/links.spec.ts`
- Modifier : uniquement les composants que les tests mettent en défaut

**Interfaces :**
- Consomme : toutes les pages (tâches 4 à 8).

- [ ] **Étape 1 : écrire les tests**

`tests/e2e/a11y.spec.ts` :

```ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { projectSlugs } from '../../content/types';
import { locales } from '../../lib/i18n';

const paths = locales.flatMap((locale) => [`/${locale}`, ...projectSlugs.map((slug) => `/${locale}/projects/${slug}`)]);

for (const path of paths) {
  test(`axe ${path} : aucune violation grave`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const blocking = results.violations
      .filter((v) => v.impact === 'serious' || v.impact === 'critical')
      .map((v) => `${v.id} → ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`);
    expect(blocking).toEqual([]);
  });
}
```

`tests/e2e/links.spec.ts` :

```ts
import { test, expect } from '@playwright/test';
import { projectSlugs } from '../../content/types';
import { locales } from '../../lib/i18n';

const paths = locales.flatMap((locale) => [`/${locale}`, ...projectSlugs.map((slug) => `/${locale}/projects/${slug}`)]);

test('tous les liens internes répondent sans erreur', async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'les liens sont identiques en mobile');
  const internal = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href]')
      .evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href') ?? ''));
    for (const href of hrefs) {
      if (href.startsWith('/')) internal.add(href.split('#')[0] || path);
    }
  }
  expect(internal.size).toBeGreaterThan(10);
  for (const href of internal) {
    const response = await request.get(href);
    expect.soft(response.status(), href).toBeLessThan(400);
  }
});
```

- [ ] **Étape 2 : lancer**

```bash
npm run test:e2e -- a11y.spec.ts links.spec.ts
```

Attendu : vert. En cas de violation, corriger le composant visé par le sélecteur indiqué. Exemples :
- **`color-contrast` :** foncer le fond ou éclaircir le texte, en restant dans la palette `console-*` ;
- **`landmark-unique` :** donner un `aria-label` distinct au `nav` en cause ;
- **`link-name` :** ajouter un texte accessible.

Relancer jusqu'au vert. Les seules modifications autorisées sont des corrections d'accessibilité dans `components/portfolio/*`. Les noter pour le message de commit.

- [ ] **Étape 3 : commit**

```bash
git status --short components/portfolio
git add tests/e2e/a11y.spec.ts tests/e2e/links.spec.ts
# Seulement si l'étape 2 a modifié des composants : ajouter chacun par son chemin, ex.
# git add components/portfolio/Hero.tsx
git commit -m "test(portfolio): accessibilité (axe, WCAG 2.2 AA) et liens internes sur toutes les pages

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Tâche 10 : Lighthouse, CI GitHub Actions et README

**Fichiers :**
- Créer : `lighthouserc.json`, `.github/workflows/ci.yml`
- Modifier : `README.md`

**Interfaces :**
- Consomme : les scripts npm de la tâche 1.

- [ ] **Étape 1 : `lighthouserc.json`**

```json
{
  "ci": {
    "collect": {
      "startServerCommand": "npm run start -- -p 3200",
      "startServerReadyPattern": "Ready",
      "url": [
        "http://localhost:3200/fr",
        "http://localhost:3200/en",
        "http://localhost:3200/fr/projects/qa360",
        "http://localhost:3200/en/projects/senbimo"
      ],
      "numberOfRuns": 1,
      "settings": { "preset": "desktop" }
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.9 }],
        "categories:accessibility": ["error", { "minScore": 0.95 }],
        "categories:best-practices": ["error", { "minScore": 0.95 }],
        "categories:seo": ["error", { "minScore": 0.95 }]
      }
    },
    "upload": { "target": "filesystem", "outputDir": ".lighthouseci" }
  }
}
```

- [ ] **Étape 2 : lancer Lighthouse en local**

```bash
npm run build
npm run lhci
```

Attendu : « All results processed! » sans assertion en échec. Si un seuil n'est pas atteint, lire le rapport dans `.lighthouseci/` et corriger la cause : image sans dimensions, contraste, méta manquante. Ne pas baisser les seuils de la spec §7.

- [ ] **Étape 3 : `.github/workflows/ci.yml`**

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  quality:
    name: Lint, types, tests, Lighthouse
    runs-on: ubuntu-24.04
    timeout-minutes: 25
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
      - uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7.1.0
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run test:unit
      - run: npm run build
      - run: npx playwright install --with-deps chromium
      - run: npm run test:e2e
        env:
          CI: 'true'
      - run: npm run lhci
      - if: failure()
        uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7.0.2
        with:
          name: rapports-qualite
          path: |
            playwright-report/
            test-results/
            .lighthouseci/
          retention-days: 14
```

- [ ] **Étape 4 : README**

Remplacer `README.md` par :

````markdown
# xyqo.ai — portfolio de Bassirou Diop

Lead & Coach QA | SDET QA Architect | Reliability & Quality at Scale | DevOps Automation · CI/CD · Observability

Site en ligne : https://www.xyqo.ai (FR) · https://www.xyqo.ai/en (EN)

## Ce que contient le site

- Un accueil avec le parcours, l'expertise, les recommandations et le contact.
- Cinq études de cas : QA360, SenBimo, Ytosign, kalmqa-lab, Contract Reader.
- `/contract-reader` : le prototype d'analyse de contrats ; démo en pause tant que son back-end est suspendu.

## Stack

Next.js 14 (App Router, génération statique), TypeScript, Tailwind CSS. Les contenus sont des objets TypeScript typés (`content/`) : une version anglaise incomplète casse le typecheck.

## Qualité

| Contrôle | Commande |
|---|---|
| Lint | `npm run lint` |
| Types | `npm run typecheck` |
| Tests unitaires (parité FR/EN, règles de contenu, langue) | `npm run test:unit` |
| Tests E2E Playwright, desktop et mobile (routage, pages, accessibilité axe, liens, SEO) | `npm run test:e2e` |
| Lighthouse (performance ≥ 90, accessibilité, bonnes pratiques et SEO ≥ 95) | `npm run build && npm run lhci` |

La CI GitHub Actions (`.github/workflows/ci.yml`) exécute tous ces contrôles sur chaque PR et sur `main`.

## Développer

```bash
nvm use        # Node 22
npm ci
npm run dev
```
````

- [ ] **Étape 5 : vérifier la chaîne complète comme en CI**

```bash
npm run lint && npm run typecheck && npm run test:unit && npm run build && CI=true npm run test:e2e && npm run lhci
```

Attendu : chaque commande se termine avec le code 0.

- [ ] **Étape 6 : commit**

```bash
git add lighthouserc.json .github/workflows/ci.yml README.md
git commit -m "ci(portfolio): pipeline GitHub Actions (lint, types, tests unitaires et E2E, axe, Lighthouse) et README

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Tâche 11 : vérification finale et mise en ligne (sur accord)

**Fichiers :** aucun nouveau fichier.

- [ ] **Étape 1 : relecture de la couverture de la spec**

Cocher chaque point de la spec §1 à §8 contre le site lancé (`npm run build && npm run start -- -p 3100`) :
- §1 : les critères de succès ;
- §4 : les 7 blocs de l'accueil ;
- §5 : les sections des études de cas ;
- §6 : le thème ;
- §7 : les contrôles qualité ;
- §8 : le bandeau et l'absence de lien de démo.

- [ ] **Étape 2 : captures pour Bassirou**

Dans le navigateur intégré, faire des captures en desktop puis en mobile de `/fr`, `/en/projects/qa360` et `/contract-reader`. Les montrer à Bassirou avec un résumé : ce qui a été fait, les résultats de la chaîne qualité, et les points ouverts de la spec §10 encore actifs.

- [ ] **Étape 3 : mise en ligne, seulement après l'accord explicite de Bassirou**

Avant le push, vérifier que l'URL du remote ne contient plus de jeton (spec §10.6) :

```bash
git remote get-url origin | grep -q '@github.com' && echo 'STOP : jeton dans le remote' || echo ok
```

En cas de « STOP », demander à Bassirou de révoquer le jeton, puis lancer `git remote set-url origin https://github.com/xyqotech/xyqo-home.git`. L'authentification passe par `gh`.

```bash
git push -u origin feat/portfolio
gh pr create --base main --head feat/portfolio --title "Portfolio xyqo.ai : accueil, 5 études de cas, CI qualité" --body-file /tmp/pr-body.md
```

`/tmp/pr-body.md` résume :
- les décisions (spec §2) ;
- la chaîne qualité et ses résultats ;
- les points ouverts (§10).

Il se termine par :

```
🤖 Generated with [Claude Code](https://claude.com/claude-code)
```

- [ ] **Étape 4 : après la fusion**

Vérifier sur https://www.xyqo.ai :
- `/` redirige vers `/fr` ;
- `/en` répond ;
- `/contract-reader` affiche le bandeau ;
- `/sitemap.xml` liste 12 URL.
