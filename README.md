# xyqo.ai — portfolio de Bassirou Diop

Lead & Coach QA | SDET QA Architect | Reliability & Quality at Scale | DevOps Automation · CI/CD · Observability

Site en ligne : https://www.xyqo.ai/fr (FR) · https://www.xyqo.ai/en (EN)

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
