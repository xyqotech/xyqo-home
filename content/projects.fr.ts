import type { Project, ProjectSlug } from './types';
import { excerptCode } from './test-excerpts';
import { storiesFr } from './stories.fr';
import { flowsFr } from './flows.fr';

export const projectsFr: Record<ProjectSlug, Project> = {
  qa360: {
    slug: 'qa360',
    story: storiesFr.qa360,
    flow: flowsFr.qa360,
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
          '235 fichiers Vitest, dont 170 pour le cœur et 43 pour le CLI',
          '17 specs Playwright : vérification des preuves dans Chromium, Firefox et WebKit, y compris en file:// et hors contexte sécurisé',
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
    tests: {
      unit: '235 fichiers Vitest, dont 170 pour le cœur et 43 pour le CLI',
      e2e: '17 specs, dans Chromium, Firefox et WebKit',
      focus: 'Zéro requête réseau, CSP, XSS, parcours au clavier, file:// et contexte non sécurisé',
      ci: 'Matrice de versions Node, couverture, smoke test du CLI',
    },
    excerpt: { ...excerptCode.qa360, caption: 'Extrait : aucune signature ni clé ne doit sortir dans une requête. Le piège réseau est une fixture Playwright maison, active sur chaque test.' },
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
    video: {
      src: '/projects/qa360/video-fr.mp4',
      poster: '/projects/qa360/video-fr.webp',
      width: 1920,
      height: 1080,
      seconds: 37,
      description:
        "Vidéo sans son, 37 secondes. La vidéo s'ouvre sur une CI au vert, « 42 passed » : mais quels tests ont tourné ? Dans un terminal, QA360 lance une petite suite Playwright dont un test échoue, puis scelle la liste des tests dans une preuve signée Ed25519. Le test qui échoue est supprimé : la suite repasse au vert, mais qa360 diff compare les deux preuves et nomme le test disparu, en précisant qu'il échouait. Enfin, dans la page de vérification de QA360, ouverte hors ligne, une preuve dont le verdict a été réécrit de « fail » à « pass » est rejetée dès son dépôt, car sa signature ne concorde plus. Écran de fin : QA360, des résultats de test qu'un tiers peut vérifier.",
    },
    media: [],
    nextSteps: [
      'Réactiver le lint en CI, mis en pause le temps de corriger la configuration ESLint',
      'Publier la v3.0.0 sur npm : le paquet public en est resté à la 2.3.3',
      'Ouvrir le dépôt au public',
    ],
  },
  senbimo: {
    slug: 'senbimo',
    story: storiesFr.senbimo,
    flow: flowsFr.senbimo,
    name: 'SenBimo',
    pitch:
      'Plateforme sénégalaise de logement : location courte durée et gestion locative longue durée, dans un même produit.',
    badge: { label: 'En production', tone: 'pass' },
    proof: '217 fichiers Vitest, 42 fichiers pgTAP et 20 parcours E2E Playwright, joués à chaque PR.',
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
          "217 fichiers Vitest, dont 52 tests d'intégration sur une vraie base",
          '42 fichiers pgTAP : structure, transitions, immutabilité, RLS, tâches planifiées',
          '20 parcours E2E Playwright, avec et sans JavaScript, sur mobile 360 px et au clavier',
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
    tests: {
      unit: "217 fichiers Vitest, dont 52 d'intégration sur une vraie base, et 42 fichiers pgTAP",
      e2e: '20 parcours, avec et sans JavaScript, sur mobile 360 px et au clavier',
      focus: 'Structure, transitions, immutabilité et RLS vérifiées en SQL (pgTAP), faux service Ytosign, captures de preuve',
      ci: 'À chaque PR : stack Supabase, migrations et seed rejoués, E2E sur next start',
    },
    excerpt: { ...excerptCode.senbimo, caption: "Extrait d'un parcours : au clavier, « Tab » mène au bouton Rechercher, et « Entrée » lance la recherche sans recharger la page." },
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
    video: {
      src: '/projects/senbimo/video-fr.mp4',
      poster: '/projects/senbimo/video-fr.webp',
      width: 1920,
      height: 1080,
      seconds: 39,
      description:
        "Vidéo sans son, 39 secondes. Elle s'ouvre sur un message, « Envoyez-moi un acompte sur Wave et je bloque les dates » : le premier pas d'une arnaque. Sur SenBimo, une voyageuse écrit à un hôte depuis son téléphone et donne son numéro : à l'écran, il est masqué jusqu'à la confirmation d'une réservation. L'hôte demande un acompte sur Wave : le message n'est pas envoyé, et l'écran explique que le séjour se règle à l'arrivée. Dans un terminal, le parcours de bout en bout de la messagerie, rejoué par la CI à chaque pull request, vérifie ces promesses sans JavaScript, y compris le texte original gardé en base pour arbitrer : 32 vérifications sur 32. Écran de fin : SenBimo, senbimo.com, réserver au Sénégal en confiance.",
    },
    media: [
      {
        src: '/projects/senbimo/video-poster.webp',
        alt: 'Voir la vidéo de présentation SenBimo (30 s)',
        caption: 'Vidéo de présentation (30 s), hébergée sur senbimo.com',
        width: 1294,
        height: 720,
        href: 'https://senbimo.com/videos/senbimo-30s.mp4',
      },
      {
        src: '/projects/senbimo/cockpit.png',
        alt: "Cockpit de l'équipe SenBimo : la liste des actions à traiter",
        caption: 'Cockpit de suivi, capturé par un parcours E2E',
        width: 1280,
        height: 860,
      },
      {
        src: '/projects/senbimo/annonce-photos.png',
        alt: "Espace hôte SenBimo : gestion des photos d'une annonce",
        caption: 'Espace hôte, capturé par un parcours E2E',
        width: 1280,
        height: 805,
      },
    ],
    nextSteps: [
      'Lancement public, visé pour décembre 2026',
      "Ajouter un suivi d'erreurs applicatif en plus des contrôles de santé",
    ],
  },
  ytosign: {
    slug: 'ytosign',
    story: storiesFr.ytosign,
    flow: flowsFr.ytosign,
    name: 'Ytosign',
    pitch:
      "Service de signature électronique en ligne : les signataires n'ont besoin ni de compte ni d'application, juste d'un lien et d'un code reçu par e-mail.",
    badge: { label: 'Licence propriétaire', tone: 'info' },
    proof: 'Image Docker multi-architecture démarrée et vérifiée (/healthz) en CI avant chaque publication.',
    stack: ['Next.js 16', 'PostgreSQL 18', 'Drizzle ORM', 'Docker', 'Playwright'],
    period: 'Depuis octobre 2026',
    role: 'Fondateur : conception, développement, tests et mise en production',
    repo: { visibility: 'private', license: 'Licence propriétaire' },
    links: [{ label: 'ytosign.com', href: 'https://ytosign.com' }],
    problem:
      "Les services de signature en ligne imposent souvent un compte au signataire et un abonnement. Sur Ytosign, un lien et un code reçu par e-mail suffisent, et chaque document signé s'accompagne d'un dossier de preuve que chacun peut vérifier. Niveau visé : signature électronique simple avec dossier de preuve.",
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
    tests: {
      unit: '32 fichiers Vitest sur un vrai PostgreSQL, une base jetable par fichier',
      e2e: '10 specs en Page Object Model, sur Chrome desktop et Pixel 7',
      focus: "Contrat d'API et OpenAPI, webhooks, PDF scellé vérifié de bout en bout",
      ci: 'Image Docker démarrée et vérifiée (/healthz, non root) avant publication',
    },
    excerpt: { ...excerptCode.ytosign, caption: "Extrait : signataire, puis approbateur, puis copie, jusqu'au PDF scellé et vérifié, sans que l'e-mail du signataire n'apparaisse. Page Objects et fixtures dédiées." },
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
    video: {
      src: '/projects/ytosign/video-fr.mp4',
      poster: '/projects/ytosign/video-fr.webp',
      width: 1920,
      height: 1080,
      seconds: 36,
      description:
        'Vidéo sans son, 36 secondes. Un envoi est préparé sur ordinateur, puis signé sur téléphone avec un code reçu par e-mail. Le document est ensuite vérifié en ligne : intact, il est reconnu ; avec un seul octet modifié, il est rejeté.',
    },
    media: [
      {
        src: '/projects/ytosign/accueil.png',
        alt: "Page d'accueil de ytosign.com",
        caption: 'ytosign.com, en production',
        width: 1280,
        height: 345,
      },
    ],
    nextSteps: [
      'Poser un premier tag de version (la 0.1.0 est publiée sans tag)',
      'Ajouter un seuil de couverture de code en CI',
      'Tester aussi sur Firefox et Safari, puis en CI',
    ],
  },
  'kalmqa-lab': {
    slug: 'kalmqa-lab',
    story: storiesFr['kalmqa-lab'],
    flow: flowsFr['kalmqa-lab'],
    name: 'kalmqa-lab',
    pitch:
      "Laboratoire d'infrastructure as code qui déploie, supervise, sauvegarde et éprouve une vraie application en production : Ytosign.",
    badge: { label: 'Labo IaC · dépôt public', tone: 'pass' },
    proof:
      'À chaque push, la CI démarre toute la pile et y joue 3 scénarios Playwright (7 tests), dont une vraie panne de la base.',
    stack: ['Terraform', 'GCP', 'Docker Compose', 'Prometheus', 'Grafana', 'Playwright'],
    period: 'Depuis novembre 2026',
    role: 'Conception, provisionnement, supervision, tests et exploitation',
    repo: { visibility: 'public', license: 'Licence MIT', url: 'https://github.com/xyqotech/kalmqa-lab' },
    links: [
      { label: 'Code sur GitHub', href: 'https://github.com/xyqotech/kalmqa-lab' },
      { label: "ytosign.com, l'application supervisée", href: 'https://ytosign.com' },
    ],
    problem:
      "Déployer une application ne suffit pas : il faut savoir qu'elle tombe avant les utilisateurs, pouvoir la restaurer, et vérifier à chaque modification que tout tient encore ensemble. kalmqa-lab rend tout cela reproductible, et sert de support à KalmQA, une formation gratuite à l'automatisation des tests et au DevOps.",
    features: [
      'Terraform sur GCP : réseau VPC dédié, pare-feu limité aux ports 80 et 443, SSH via IAP, IP fixe, VM e2-small en Belgique',
      'Ytosign tel que sa CI le publie : une image épinglée par son tag sha-, la même en local et en production, pour amd64 et arm64',
      'Caddy en HTTPS automatique : seul le proxy est exposé, Grafana et Prometheus passent par un tunnel SSH',
      "10 règles d'alerte sur des mesures relevées toutes les 15 secondes : site injoignable ou lent, base injoignable ou saturée, disque, mémoire, sauvegarde en retard",
      "Alertmanager envoie un e-mail quand une alerte se déclenche, et un second quand elle se referme ; Google visite aussi le site de l'extérieur toutes les 5 minutes",
      "Sauvegarde nocturne de la base et des documents vers un bucket où le serveur peut déposer, sans relire ni effacer ; rétention 30 jours et script d'essai de restauration",
      "Déploiement par un script ordonné : aperçu, sauvegarde, mise à jour, contrôle de la supervision, puis tests de fumée depuis l'extérieur",
      "Le même script lancé depuis GitHub, par un bouton puis une approbation : GitHub entre sur le serveur sans clé stockée, par une identité fédérée limitée à ce dépôt, à main et à l'environnement de production",
    ],
    architecture: [
      { label: 'Internet' },
      { label: 'Caddy', detail: 'HTTPS' },
      { label: 'Ytosign + PostgreSQL', detail: 'Docker Compose' },
      { label: 'Prometheus', detail: 'Alertmanager, Grafana' },
      { label: 'Bucket', detail: 'sauvegarde nocturne' },
    ],
    architectureNote:
      "Une seule VM héberge la pile Compose. Comme en entreprise, le dépôt ne contient que l'infrastructure : l'application arrive par son image publiée, épinglée par un tag sha-. Déployer, c'est changer ce tag dans un commit, puis lancer le workflow « Déployer » et l'approuver. Toutes les versions d'outils sont épinglées.",
    quality: [
      {
        title: 'Tests de la pile, en CI',
        items: [
          '3 scénarios Playwright (7 tests) joués à chaque push sur la pile démarrée : santé, API, supervision',
          "Un document envoyé par l'API est signé, scellé, et sa preuve se relit",
          "La base arrêtée pour de bon : /healthz, la sonde et l'alerte doivent le voir, puis tout revient sans redémarrer Ytosign",
          'Les tests de fumée du déploiement, rejoués sur la même pile : ils sont eux-mêmes éprouvés à chaque push',
        ],
      },
      {
        title: 'Contrôles statiques, en CI',
        items: [
          'Terraform : mise en forme, fournisseurs verrouillés, validate',
          'ShellCheck sur chaque script, promtool sur la configuration et les règles, docker compose config sur les deux piles',
          'Actions épinglées par empreinte de commit, jeton en lecture seule, mots de passe jetables',
        ],
      },
      {
        title: 'Validé en production',
        items: [
          "Application arrêtée : la sonde échoue à 12 secondes, l'alerte part à 79 secondes",
          'Signature réelle : empreinte du PDF vérifiée, 16 événements du journal chaînés',
          "Sauvegarde nocturne réussie, restauration essayée dans une base jetable, e-mails d'alerte d'essai reçus",
          'Déploiement depuis GitHub : une simulation, puis un vrai déploiement, fumée et supervision vérifiées',
        ],
      },
      {
        title: 'Répété sur une pile jetable',
        items: [
          'Le script de déploiement, avant son premier passage en production',
          "Le retour à la version d'avant, entre trois versions de Ytosign et dans les deux sens : données intactes",
        ],
      },
      {
        title: 'Sécurité',
        items: [
          'Aucun secret dans le dépôt : uniquement des fichiers .example',
          'Depuis Internet, seuls les ports 80 et 443 répondent',
          'Moindre privilège : le serveur ne peut que déposer ses sauvegardes, le compte de supervision ne lit pas les données',
          "Déploiement sans clé stockée : GitHub n'entre que depuis main et l'environnement de production, après approbation",
        ],
      },
    ],
    tests: {
      unit: 'Aucun : des contrôles statiques à la place (Terraform, ShellCheck, promtool, Compose)',
      e2e: '3 scénarios (7 tests) sur la pile démarrée en CI',
      focus: "Panne de la base provoquée : application, sonde et alerte doivent la voir ; signature par l'API de bout en bout",
      ci: 'À chaque push : contrôles statiques, puis pile démarrée et éprouvée ; déploiement sur bouton et approbation',
    },
    excerpt: {
      ...excerptCode.kalmqa,
      caption:
        "Extrait du scénario de panne : en CI, la base est arrêtée pour de bon, et chaque maillon doit le voir, de l'application jusqu'à l'alerte.",
    },
    pipeline: {
      title: 'Pipeline CI (GitHub Actions, à chaque push), puis déploiement sur approbation',
      steps: [
        { label: 'Contrôles statiques', detail: 'Terraform, ShellCheck, promtool' },
        { label: 'Pile démarrée', detail: 'image publiée de Ytosign' },
        { label: 'Scénarios Playwright', detail: 'dont une panne de la base, puis la fumée' },
        { label: 'Workflow « Déployer »', detail: 'un bouton, puis une approbation' },
        { label: 'Déploiement ordonné', detail: 'sauvegarde, aperçu, mise à jour' },
        { label: 'Vérification', detail: 'supervision et tests de fumée' },
      ],
    },
    video: {
      src: '/projects/kalmqa-lab/video-fr.mp4',
      poster: '/projects/kalmqa-lab/video-fr.webp',
      width: 1920,
      height: 1080,
      seconds: 39,
      description:
        'Vidéo sans son, 39 secondes. Sur une copie jetable de la pile, la base de données est arrêtée : le tableau de bord de supervision passe au rouge et les alertes se déclenchent. Une fois la base relancée, le service est rétabli et les alertes se referment. La CI rejoue ce même scénario de panne à chaque push.',
      note: 'Prises réelles, accélérées : le compteur affiche le temps réel.',
    },
    media: [],
    nextSteps: [
      "Ajouter le journal d'accès du proxy",
      'Répéter une restauration complète à blanc, sur un serveur neuf',
    ],
  },
  'agents-playwright': {
    slug: 'agents-playwright',
    story: storiesFr['agents-playwright'],
    flow: flowsFr['agents-playwright'],
    name: "Agents d'IA sous garde-fous",
    pitch:
      "Trois agents d'IA planifient, écrivent et réparent des tests Playwright sur Ytosign, jusqu'à la CI : périmètre fermé, tests prouvés par des fautes plantées, fusion humaine.",
    badge: { label: 'Cas réel · parcours enregistré', tone: 'info' },
    proof:
      '7 fautes plantées une à une dans le code : aucune ne passe. En CI, la branche des agents passe avec ses 79 tests ; une branche témoin, une ligne hors périmètre, est refusée.',
    stack: ['Playwright 1.64', 'TypeScript', 'GitHub Actions', 'Bash', 'Claude'],
    period: 'Décembre 2026',
    role: "Cadrage, garde-fous, décisions et relecture ; l'exécution est confiée à des agents d'IA",
    repo: { visibility: 'private', license: 'Dépôt privé de Ytosign' },
    links: [{ label: "L'étude de cas Ytosign", href: '/fr/projects/ytosign' }],
    problem:
      "Un agent d'IA écrit un test en quelques minutes. La difficulté est ailleurs : savoir si ce test vérifie quelque chose, et être sûr que l'agent n'a rien modifié d'autre pour le faire passer. Ce cas y répond par des preuves, sur une vraie suite : celle de Ytosign. Le sujet : le code à usage unique de la signature, valable 10 minutes et 5 essais.",
    features: [
      "Un périmètre fermé : un agent de test n'écrit que dans les plans et dans les tests. Un script le vérifie, en local comme en CI",
      "Un rapporteur Playwright qui fait échouer la suite dès qu'un test est sauté, remis à plus tard ou attendu en échec",
      'La boucle planifier, générer, réparer fournie par Playwright 1.64, pilotée en ligne de commande par trois agents, un par rôle, sans rien installer de plus',
      'Un plan de test lu par une personne avant tout test : 7 scénarios proposés, 4 retenus, un par règle',
      'Un outil de preuve qui plante une faute à la fois dans le code, rejoue les tests, puis restaure le code',
      'Une contre-vérification indépendante après chaque agent : typage, lint, suite entière et empreinte du dépôt, sans croire son rapport sur parole',
      'Un journal horodaté et les vidéos du navigateur de chaque agent',
    ],
    architecture: [
      { label: 'Garde-fous', detail: 'périmètre, tests actifs' },
      { label: 'Planificateur', detail: 'explore, propose' },
      { label: 'Relecture', detail: 'une personne choisit' },
      { label: 'Générateur', detail: 'écrit les tests' },
      { label: 'Preuve', detail: 'fautes plantées' },
      { label: 'Réparateur', detail: 'répare ou signale' },
      { label: 'CI', detail: 'périmètre et tests' },
    ],
    architectureNote:
      "Les agents travaillent sur une instance locale et jetable de Ytosign, avec des données fictives, et n'écrivent que dans deux dossiers : les plans et les tests. Leur travail part sur une branche agents/*, que la CI contrôle comme les autres et dont elle vérifie en plus le périmètre. La fusion se décide ensuite, par une personne.",
    quality: [
      {
        title: 'Garde-fous, éprouvés avant le premier agent',
        items: [
          'Contrôle de périmètre : 8 cas, 6 écarts volontaires refusés, 2 changements admis',
          'Quatre façons de faire taire un test : la suite échoue et nomme les quatre',
          'Empreinte du dépôt relevée avant et après chaque agent : aucun fichier hors périmètre',
        ],
      },
      {
        title: 'Ce que les agents ont rendu',
        items: [
          'Planificateur : 30 minutes dans un vrai navigateur, 7 scénarios proposés et 13 constats',
          'Générateur : 4 tests en Page Object Model ; la suite passe de 71 à 79 tests, sur Chrome desktop et Pixel 7',
          'Réparateur : le bouton renommé est réparé, la régression non annoncée est signalée, 2 tests laissés rouges',
        ],
      },
      {
        title: 'Preuve par fautes plantées',
        items: [
          '7 fautes plantées une à une, le code restauré après chacune',
          "5 arrêtées par les tests de l'agent, 1 par les tests serveur, 1 par le typage",
          'Chacun des 4 tests a échoué pour sa propre règle : aucune faute ne passe',
        ],
      },
      {
        title: 'En CI (GitHub Actions)',
        items: [
          'Branche des agents : périmètre respecté, 799 tests serveur et 79 tests navigateur au vert',
          'Branche témoin, une ligne de commentaire dans le code du produit : refusée en 4 secondes, le fichier est nommé',
          "Tous les tests de la branche témoin passent : seul le garde-fou l'arrête",
        ],
      },
    ],
    measuredOn: 'Chiffres mesurés le 04/12/2026',
    tests: {
      unit: 'Aucun écrit par les agents : les 799 tests serveur de Ytosign restent le second filet',
      e2e: '4 tests écrits par un agent, dans une suite de 79, sur Chrome desktop et Pixel 7',
      focus: '7 fautes plantées une à une dans le code : aucune ne passe',
      ci: "Contrôle de périmètre : une branche d'agent ne change que les plans et les tests",
    },
    excerpt: {
      ...excerptCode.agents,
      caption:
        'Extrait du premier des 4 tests écrits par le générateur : au cinquième code erroné, le code se verrouille, et même le bon code est alors refusé. Les coupes sont marquées « // … ».',
    },
    pipeline: {
      title: 'Pipeline CI (GitHub Actions)',
      steps: [
        { label: 'Contrôle de périmètre', detail: 'branches agents/*' },
        { label: 'Typecheck + ESLint' },
        { label: 'Vitest', detail: '799 tests serveur' },
        { label: 'Playwright', detail: '79 tests, aucun désactivé' },
        { label: 'Image Docker', detail: 'amd64 et arm64' },
        { label: 'Fusion', detail: 'décidée par une personne' },
      ],
    },
    terminal: [
      '$ scripts/check-agent-scope.sh "origin/$BASE_REF"',
      'Changed outside specs/ and e2e/, where a test agent may not write:',
      '  src/server/ceremony.ts',
      'Process completed with exit code 1.',
    ],
    media: [],
    nextSteps: [
      'Rendre le contrôle de périmètre obligatoire, par la protection de la branche principale',
      "Ajouter les règles de lint propres aux tests : pas d'attente fixe, pas de networkidle",
      "Étendre la boucle à d'autres parcours de Ytosign, un plan relu à la fois",
    ],
  },
  'contract-reader': {
    slug: 'contract-reader',
    story: storiesFr['contract-reader'],
    flow: flowsFr['contract-reader'],
    name: 'Contract Reader',
    pitch:
      "Analyse de contrats PDF par l'IA : parties, obligations, finances, risques et conformité RGPD, restitués dans un rapport « Board-Ready ».",
    badge: { label: 'Prototype · démo en pause', tone: 'warn' },
    proof: 'Contrat PDF → analyse GPT-4o-mini → rapport PDF généré côté serveur.',
    stack: ['Next.js 16', 'FastAPI', 'OpenAI', 'reportlab', 'Render'],
    period: '2025',
    role: 'Conception et développement, front-end et back-end',
    repo: { visibility: 'private', license: 'Back-end privé, front-end dans le dépôt public de ce site' },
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
      { label: 'Next.js 16', detail: 'Vercel' },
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
    tests: {
      unit: 'Aucun',
      e2e: 'Aucun',
      focus: 'Scripts de vérification lancés à la main',
      ci: 'Aucune',
    },
    pipeline: {
      title: 'Livraison',
      steps: [
        { label: 'Push GitHub' },
        { label: 'Vercel', detail: 'front-end' },
        { label: 'Render', detail: 'back-end, contrôle /health' },
      ],
    },
    media: [
      {
        src: '/projects/contract-reader/interface.jpg',
        alt: 'Interface de Contract Reader avec le bandeau « démo momentanément indisponible »',
        caption: "L'interface de dépôt, démo en pause",
        width: 1280,
        height: 800,
      },
    ],
    nextSteps: [
      "Relancer le back-end et corriger le contrat d'exemple",
      "Ajouter des tests d'API et des parcours E2E, puis une CI",
      'Retirer le bandeau « démo en pause »',
    ],
  },
};
