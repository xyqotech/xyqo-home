# xyqo.ai — portfolio personnel : spec de design

- **Date :** 29/11/2026
- **Statut :** validé section par section en conversation, en attente de relecture de ce document
- **Repo :** `~/xyqo-home` (public, github.com/xyqotech/xyqo-home), branche `feat/portfolio` créée depuis `main`

## 1. Objectif

Transformer xyqo.ai, dont l'accueil ne présente aujourd'hui que Contract Reader, en **portfolio personnel de Bassirou Diop**. XYQO y apparaît en signature. Le site présente :

- **le profil** : *Lead & Coach QA | SDET QA Architect | Reliability & Quality at Scale | DevOps Automation · CI/CD · Observability* ;
- **5 réalisations**, dans cet ordre : QA360, SenBimo, Ytosign, kalmqa-lab, Contract Reader ;
- **le parcours**, les recommandations et un contact.

**Publics visés :**
- un recruteur, qui doit comprendre le profil en 30 secondes ;
- un tech lead ou un CTO, qui doit trouver de la profondeur technique, surtout sur la qualité et la fiabilité ;
- un client potentiel pour une mission (audit qualité, automatisation, CI/CD, observabilité).

**Appel à l'action :** deux portes d'égale importance, « Un poste ? » et « Une mission ? ».

**Critères de succès :**
- les 5 réalisations et le parcours sont en ligne en FR et en EN ;
- chaque chiffre affiché a une source (repo, CV ou LinkedIn) et une date de mesure ;
- aucune affirmation n'est fausse : pas d'« open source » sur un dépôt privé, pas de lien vers une démo cassée ;
- la CI publique est verte : tests E2E, accessibilité et Lighthouse au niveau des seuils.

## 2. Décisions prises

| Sujet | Décision |
|---|---|
| Point de vue | Toi d'abord. XYQO est la signature, pas le sujet. |
| Langues | Bilingue. FR par défaut, EN complet. |
| Structure | Accueil scannable, plus une étude de cas par projet. |
| Direction visuelle | A, « console de fiabilité » : thème sombre avec les couleurs du logo. |
| Contract Reader | Présenté comme un prototype en pause. Relancer la démo est un chantier séparé. |
| Dépôts privés | Pas de lien GitHub et jamais « open source ». La licence est affichée avec « code présenté sur demande ». |
| Dates du parcours | On suit LinkedIn, plus détaillé et plus récent que le CV. |
| Contact | E-mail (`support@xyqo.ai` par défaut, voir §10) et LinkedIn. Pas de téléphone. |

## 3. Architecture technique

- **Stack conservée :** Next.js 14 (App Router), React 18, TypeScript, Tailwind 3, framer-motion. Aucune montée de version dans ce chantier.
- **Routage bilingue :**
  - `app/[locale]/page.tsx` : accueil, `locale` valant `fr` ou `en` ;
  - `app/[locale]/projects/[slug]/page.tsx` : étude de cas, `slug` parmi `qa360 | senbimo | ytosign | kalmqa-lab | contract-reader` ;
  - `generateStaticParams` génère tout en statique (SSG) ;
  - `middleware.ts` redirige `/` vers `/fr`, ou vers `/en` si `Accept-Language` préfère l'anglais. Il exclut `/contract-reader`, `/api`, `/_next` et les fichiers statiques.
- **Sélecteur de langue :** il garde la page courante (`/fr/projects/x` ↔ `/en/projects/x`).
- **Contenu :**
  - des fichiers TypeScript typés : `content/types.ts`, `content/fr.ts`, `content/en.ts`, et `content/projects/*.ts` si un fichier devient trop gros ;
  - un type `SiteContent` commun, de sorte qu'une langue incomplète casse le typecheck ;
  - ni CMS ni bibliothèque i18n.
- **Pages inchangées :** `/contract-reader` et `/api/*` gardent leurs URL et leur code. `/contract-reader` reçoit seulement son propre `layout.tsx`, qui porte la bannière de §8.
- **Ancienne page :** `app/page.tsx` est supprimée, la redirection se fait par le middleware. `app/page.tsx.backup` et `app/page-maintenance.tsx` sont supprimés, car c'est du code mort.
- **Mises en page racines :** on suit le schéma documenté par next-intl pour Next 14.
  - `app/layout.tsx` devient une racine « transparente » : il importe `globals.css` et renvoie `children`.
  - `app/[locale]/layout.tsx` pose `<html lang={locale}>`, les polices et le thème console.
  - `app/contract-reader/layout.tsx` pose `<html lang="fr">` et `themes.css`.
  - `app/not-found.tsx` pose son propre `<html>` pour les URL inconnues.
  - Aucun fichier existant n'est déplacé. (Ce schéma remplace les groupes de routes envisagés d'abord : il évite les pièges de « racine manquante » sur la page 404.)
- **SEO :**
  - `generateMetadata` par langue, avec `alternates.languages` (hreflang FR/EN) ;
  - `app/sitemap.ts` et `app/robots.ts` ;
  - image Open Graph statique en 1200×630, une par langue ;
  - JSON-LD `Person` sur l'accueil (nom, titre, `sameAs` vers LinkedIn et GitHub) ;
  - `metadataBase` = `https://www.xyqo.ai`.
- **Hygiène du repo :**
  - ajouter `node_modules/`, `apps/` (restes non suivis de la branche b2bShop) et `..bfg-report/` au `.gitignore` ;
  - ne jamais faire `git add -A` sur ce repo.

## 4. Accueil `/[locale]`

Les blocs s'enchaînent dans cet ordre.

1. **En-tête.**
   - Nom et titre exact (§1).
   - Promesse, d'après la section « Infos » de LinkedIn : FR « Je prends la responsabilité des résultats de qualité et de fiabilité, pas seulement des activités de test. » / EN « I take ownership of quality and reliability outcomes, not just testing activities. »
   - 4 chiffres, chacun avec sa source écrite en petit dessous (pas seulement au survol, pour rester lisible au clavier et sur mobile) : **10+ ans** QA · **−40 %** de régressions post-déploiement (France TV, CV) · **1 000+** tests E2E Cypress (Leetchi, LinkedIn) · **MTTR −45 %** (Kering, LinkedIn).
   - Boutons « Un poste ? » et « Une mission ? », qui mènent aux ancres de contact.
2. **Réalisations.** 5 cartes, chacune avec nom, pitch en une ligne, preuve chiffrée, 3 à 5 technologies, badge de statut et lien vers l'étude de cas.

   | Projet | Badge | Preuve |
   |---|---|---|
   | QA360 | Licence MIT · v3.0.0 | Preuves de tests signées (Ed25519), vérifiables hors ligne par un tiers ; 3 verdicts pass / fail / inconclusive |
   | SenBimo | En production | 214 fichiers Vitest, 42 pgTAP et ~20 parcours E2E Playwright, joués à chaque PR |
   | Ytosign | Licence Apache-2.0 | Image Docker multi-arch démarrée et vérifiée (`/healthz`) en CI avant publication |
   | kalmqa-lab | Labo IaC · public | Panne provoquée : alerte en ~80 s (Prometheus/Alertmanager) |
   | Contract Reader | Prototype · démo en pause | Contrat PDF → analyse IA → rapport PDF « Board-Ready » |

3. **Ce que j'apporte.** 4 piliers :
   - stratégie et gouvernance qualité (shift-left / shift-right) ;
   - automatisation SDET (Playwright, Cypress, Karate, k6) ;
   - DevOps et CI/CD (GitHub Actions, GitLab, Jenkins, Azure DevOps, Docker, Terraform) ;
   - observabilité et fiabilité (Grafana, Prometheus, Kibana, Dynatrace).

   S'y ajoute un encart « Coach » : 4 squads coachées chez Sonepar, montée en compétence Playwright chez Believe, formation KalmQA.
4. **Parcours.** Une frise.
   - XYQO / QA360, fondateur (2025 → aujourd'hui) : mission Believe en oct. 2025 – janv. 2026 et produits personnels.
   - Senior QA Consultant freelance (oct. 2021 – nov. 2025) : France Télévisions (QA Lead), Leetchi (Senior QA Automation).
   - Publicis Sapient / Sonepar (oct. 2020 – oct. 2022).
   - Kering (oct. 2018 – juin 2020).
   - Chronopost (juil. 2017 – sept. 2018).
   - Orange (avr. 2016 – juil. 2017).
   - Bloc replié « Expériences précédentes » : Enedis, Orange, Renault, Crédit Agricole SA.
   - Formation : Master ETNA (2008–2010), licence pro à l'Université de Toulouse (2007–2008).
   - Certifications : ITIL, Scrum, Selenium.
5. **Recommandations.** 4 extraits courts, dans leur langue d'origine, avec nom, rôle, entreprise, date et lien vers le profil LinkedIn : Adrien Delaune (Believe, 2026), Sébastien Pousse (Leetchi, 2025), Anoop Gupta (Publicis Sapient, 2025), Souleymane Gnandou (Kering, 2020).
6. **Contact.**
   - « Un poste ? » : LinkedIn, CV (voir §10), e-mail.
   - « Une mission ? » : audit qualité, mise en place d'automatisation, CI/CD et observabilité, puis e-mail.
7. **Pied de page.** XYQO avec le logo, liens LinkedIn et GitHub (organisation xyqotech), © 2026.

## 5. Études de cas `/[locale]/projects/[slug]`

Toutes suivent le même modèle :

1. **En-tête :**
   - nom, pitch, statut, période ;
   - rôle : seul fondateur, de la conception à l'exploitation ;
   - liens : production, démo, et GitHub seulement si le dépôt est public.
2. **Problème et ce que j'ai construit :** 4 à 6 fonctionnalités clés.
3. **Architecture :** un composant « pipeline » piloté par les données (boîtes reliées par des flèches) et la stack.
4. **Qualité et fiabilité**, le cœur de la page :
   - tests (types, outils, volumes) ;
   - pipeline CI étape par étape (même composant pipeline) ;
   - observabilité ;
   - sécurité.

   Chaque bloc de chiffres porte « mesuré le 29/11/2026 ».
5. **Prochaines étapes :** honnêtes, assumées.
6. **Bas de page :** projet précédent / projet suivant, puis le contact.

**Sources de contenu :** les fiches établies à partir des repos le 29/11/2026, que le contenu doit reprendre fidèlement.

- **QA360**
  - Repo : `~/QA360`, privé, MIT, v3.0.0, 999 commits depuis le 05/10/2025.
  - Fonctionnement : CLI `init/run/preflight/audit/verify/diff/keys/session/secrets/doctor`. Preuve JSON signée Ed25519 et vérifiable hors ligne. Avec `qa360 run -- <commande>`, le CLI scelle la liste des tests exécutés, pas seulement leur nombre.
  - CI : workflows `test`, `release`, `verify-web-pages`.
  - Visuel : la sortie terminale réelle de `qa360 run`, rendue en bloc « terminal ».
- **SenBimo**
  - Repo : `~/senbimo`, privé. Production sur senbimo.com.
  - Stack : Next.js 16, Supabase (95 migrations).
  - Architecture : modules métier ; RLS fermé, seule l'API accède aux données en service role ; statuts gérés par des moteurs SQL ; journaux `events`, `ledger_entries` et `audit_log` en ajout seul.
  - CI : lint → typecheck → `supabase db reset` → pgTAP → Vitest → build → E2E. Une fusion dans `main` déploie.
  - Observabilité : santé horaire.
  - Sécurité : HSTS, CSP, MFA, OTP, webhooks signés.
  - Visuels : le poster de la vidéo de 30 s (copié dans le repo, 1294×720) avec un lien vers la vidéo hébergée sur senbimo.com (`/videos/senbimo-30s.mp4`, 8,5 Mo, pas copiée). S'y ajoutent 2 captures de `e2e/preuves`, choisies **après relecture** car elles contiennent des données de test.
- **Ytosign**
  - Repo : `~/ytosign`, privé, Apache-2.0. Production sur ytosign.com.
  - Fonctionnalités : signature simple avec dossier de preuve ; signataires sans compte (lien + code OTP) ; journal d'audit chaîné en SHA-256 et protégé par triggers ; sceau PKCS#7 ; API REST OpenAPI 3.1 ; webhooks HMAC.
  - Tests : 32 fichiers Vitest sur un vrai Postgres, 10 specs Playwright en Page Object Model (desktop et Pixel 7).
  - CI en 3 jobs : test, puis image (vérifiée non-root via `/healthz`), puis publish (multi-arch, par digest).
  - Sécurité : `SECURITY.md` avec modèle de menaces.
  - Visuels : captures des pages publiques de ytosign.com.
- **kalmqa-lab**
  - Repo : `~/kalmqa-lab`, **public**.
  - Infra : Terraform GCP (VPC, pare-feu 80/443, SSH via IAP, VM e2-small, bucket de sauvegardes 30 j, sonde Cloud Monitoring) et Docker Compose (Caddy HTTPS, Prometheus, Alertmanager, Grafana, exporters).
  - Supervision : 10 règles d'alerte, sauvegarde nocturne et essai de restauration.
  - Pannes provoquées et documentées : alerte à 79–80 s.
  - Visuel : schéma de la pile.
  - Prochaine étape : déploiement automatisé, car il n'y a pas de CI.
- **Contract Reader** : voir §8.

## 6. Identité visuelle : « console de fiabilité »

- **Fond** bleu nuit (≈ `#0b1424`), surfaces surélevées (≈ `#13213a`), texte principal blanc et texte secondaire bleu-gris (≈ `#9fc0d4`).
- **Accents** tirés du logo : turquoise / cyan (≈ `#22c3d6`), bleu (≈ `#0a6fc2`). Couleurs de statut : `pass` vert (≈ `#5fd3b5`), `inconclusive` ambre (≈ `#f2b45c`), `fail` rouge.
- **Typographie :** une sans-serif pour le texte et une police mono pour les touches « terminal » (lignes de commande, badges, pipelines CI). Les deux sont chargées via `next/font`.
- **Tokens :** CSS variables plus `tailwind.config.js` (`theme.extend.colors`). Le `themes.css` existant reste dédié à `/contract-reader`.
- **Animations :** des transitions au survol seulement. L'apparition au scroll est abandonnée, car elle cache le contenu (opacité 0) aux visiteurs sans JavaScript et fausse les contrôles d'accessibilité.
- **Contraste :** WCAG AA minimum sur tout le texte, vérifié par les tests (§7).
- **Thème :** pas de bascule clair/sombre.
- **Logo :** le PNG actuel a un fond clair. Il faut une version adaptée au fond sombre (SVG ou PNG transparent). À défaut, on utilise le monogramme hexagonal seul sur une pastille claire.

## 7. Qualité du site

- **Playwright** (Chromium desktop et mobile) :
  - accueil et 5 études de cas, en FR et en EN : sections clés présentes, titre et `lang` corrects ;
  - le sélecteur de langue conserve la page ;
  - redirection de `/` selon `Accept-Language` ;
  - tous les liens internes répondent 200 ;
  - `/contract-reader` répond 200 (non-régression) ;
  - aucune erreur dans la console.
- **Accessibilité :** `@axe-core/playwright` sur chaque page, 0 violation `serious` ou `critical`.
- **Parité des langues :** un test vérifie les mêmes slugs, les mêmes clés et aucune chaîne vide, en plus du typage.
- **Lighthouse CI** (`@lhci/cli`) sur le build statique : performance ≥ 90, accessibilité ≥ 95, bonnes pratiques ≥ 95, SEO ≥ 95.
- **GitHub Actions** (`.github/workflows/ci.yml`) sur chaque PR et sur `main` :
  - enchaînement : install (`npm ci`) → lint → typecheck → build → Playwright + axe → Lighthouse ;
  - rapports en artefacts en cas d'échec ;
  - permissions minimales (`contents: read`) et actions épinglées.
- **Liens externes :** ils ne bloquent pas la CI, car les sites tiers sont instables. Ils sont vérifiés par un test séparé, lancé à la main.

## 8. Contract Reader

**Constat du 29/11/2026 :**
- le bundle de production appelle `https://xyqo-home.onrender.com`, qui répond « This service has been suspended » (503) : toute analyse échoue ;
- le bouton « contrat exemple » envoie `test-contracts/contrat_exemple_generique.txt` emballé en `File` `.pdf`.

**Dans ce chantier :**
- l'étude de cas présente le projet comme **« Prototype — démo en pause »** : problème, architecture (Next.js/Vercel → FastAPI/Render → OpenAI `gpt-4o-mini`, PyPDF2, rapport reportlab), sans aucun lien « Essayer » ;
- `/contract-reader` reste en ligne avec un **bandeau « Démo momentanément indisponible »** (FR) qui renvoie vers l'étude de cas, plutôt qu'une erreur à l'envoi ;
- **ne jamais lier** `xyqo-backend` (privé) ni `data/samples/`, qui semble contenir un contrat réel nominatif.

**Hors de ce chantier** (tâche séparée) : réactiver le backend Render (compte et plan à décider, clé OpenAI), corriger le contrat exemple, ajouter tests et CI au Contract Reader, puis retirer le bandeau.

## 9. Hors périmètre

- Relance de la démo Contract Reader (§8).
- Montée de version de Next.js.
- Branche `feat/b2bshop-integrate` et `/b2bShop` : jamais déployés, intouchés.
- Blog ou articles, formulaire de contact avec back-end, prise de rendez-vous en ligne, analytics.
- Version EN de `/contract-reader`.
- Rendre publics les dépôts QA360 et Ytosign. C'est ta décision ; si tu le fais, on remet les liens et la mention « open source ».

## 10. Points ouverts

À trancher avant ou pendant l'implémentation, avec la valeur par défaut entre parenthèses.

1. **E-mail publié** (`support@xyqo.ai`, l'adresse actuelle du site). Une adresse dédiée comme `contact@xyqo.ai` serait plus lisible si elle existe.
2. **CV téléchargeable :** une version sans téléphone ni e-mail personnel est nécessaire. (Je caviarde le PDF FR actuel en retirant réellement le texte, pas en le masquant ; le CV EN viendra plus tard.)
3. **Recommandations :** prévenir les 4 personnes citées. (Courtoisie, sans blocage technique.)
4. **Logo pour fond sombre** (monogramme sur pastille claire en attendant).
5. **Déploiement :** on suppose que Vercel déploie `main` sur xyqo.ai, ce que confirme l'état de la production. La mise en ligne se fera par PR vers `main`, après ton accord.
6. **Sécurité, hors code :** révoquer le jeton GitHub trouvé dans l'URL du remote local de xyqo-home et nettoyer cette URL.

## 11. Risques

- **Chiffres périmés :** atténué par la date de mesure affichée et une source pour chaque chiffre.
- **Contraste du thème sombre :** atténué par axe et Lighthouse en CI.
- **Captures contenant des données :** chaque visuel est relu avant d'être ajouté, et rien ne vient de `data/` ni des fichiers `.env`.
- **Middleware qui intercepte une route existante :** atténué par les tests de non-régression sur `/contract-reader` et `/api/*`.
