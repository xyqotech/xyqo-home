import type { HomeContent } from './types';
import { excerptCode } from './test-excerpts';
import { methodLayout } from './flow-layouts';

export const homeFr: HomeContent = {
  locale: 'fr',
  meta: {
    title: 'Bassirou Diop — Lead QA, SDET, QA Architect · XYQO',
    description:
      "Avec ou sans IA, je vérifie ce qui part en production, et je le prouve. Lead QA, SDET et QA Architect à l'esprit DevOps : ma méthode, mes tests et six études de cas détaillées (QA360, SenBimo, Ytosign, kalmqa-lab, agents d'IA sous garde-fous, Contract Reader).",
  },
  nav: {
    missions: 'Missions',
    projects: 'Réalisations',
    tests: 'Tests',
    expertise: 'Expertise',
    career: 'Parcours',
    offers: 'Offres',
    contact: 'Contact',
    menuLabel: 'Navigation principale',
    languageLabel: 'Langue',
    skipToContent: 'Aller au contenu',
  },
  hero: {
    brandLine: "XYQO · Ingénierie qualité · DevOps · Orchestration d'IA",
    name: 'Bassirou Diop',
    title: 'Lead QA · SDET · QA Architect',
    founder: 'fondateur de XYQO',
    promise: 'Avec ou sans IA, je vérifie ce qui part en production, et je le prouve.',
    traits: [
      { label: "État d'esprit DevOps", detail: 'CI/CD, supervision' },
      { label: 'Ancien développeur', detail: '2009–2012' },
      { label: 'Orienté métier', detail: 'résultats chiffrés' },
      { label: "Orchestrateur d'IA", detail: "l'IA au quotidien depuis janvier 2023" },
    ],
    metrics: [
      { value: '10+', label: "ans d'assurance qualité", source: 'CV, novembre 2026' },
      { value: '−40 %', label: 'de régressions post-déploiement', source: 'France Télévisions, 2023–2025 (CV)' },
      { value: '1 000+', label: 'tests E2E Cypress', source: 'Leetchi, 2022–2023 (LinkedIn)' },
      { value: '−45 %', label: 'de MTTR', source: 'Kering, 2018–2020 (LinkedIn)' },
    ],
    metricsSourceLabel: 'Source :',
    ctaJob: 'Un poste ?',
    ctaMission: 'Une mission ?',
    ctaCall: 'Réserver un échange de 30 min',
  },
  missions: {
    title: 'Missions clients',
    intro: "Ce que j'ai fait, ce que ça a changé, et ce qu'en disent mes clients. Les chiffres viennent de mon CV et de LinkedIn.",
    items: [
      {
        company: 'France Télévisions',
        role: 'QA Lead',
        period: '2023 – 2025',
        text: "Gouvernance qualité d'une plateforme OTT multicanale, suites Cypress et Playwright en CI/CD.",
        result: '−40 %',
        resultDetail: 'de régressions post-déploiement',
      },
      {
        company: 'Leetchi',
        role: 'Senior QA Automation',
        period: '2022 – 2023',
        text: 'Framework Cypress de plus de 1 000 tests E2E, stack k6 et Grafana.',
        result: 'P95 ÷ 3',
        resultDetail: 'latence divisée par 3 sous charge',
      },
      {
        company: 'Kering',
        role: 'Lead QA Middleware',
        period: '2018 – 2020',
        text: 'Automatisation de la passerelle Galassia (Selenium et Cucumber) sur un trafic Kafka de 150 millions de messages par jour.',
        result: '−45 %',
        resultDetail: 'de MTTR, aucune régression critique sur 12 mois de migration',
      },
      {
        company: 'Believe',
        role: 'Mission Playwright',
        period: '2025 – 2026',
        text: "Stack Playwright montée de zéro, intégrée à l'écosystème QA de l'équipe.",
        result: '2 mois',
        resultDetail: "pour faire monter l'équipe en compétence sur Playwright",
      },
    ],
  },
  method: {
    title: "Ma méthode : Preuve d'abord",
    intro:
      "Six étapes, toujours les mêmes, du besoin métier à la preuve. Le second parcours montre ce qui se passe quand un agent d'IA se trompe.",
    labels: {
      scenarios: 'Parcours',
      states: "États de l'objet",
      current: 'en cours',
      region: 'Schéma de la méthode, défilable sur petit écran',
      play: 'Lecture',
      pause: 'Pause',
      previous: 'Précédent',
      next: 'Suivant',
      steps: 'Étapes',
      step: 'étape',
      of: 'sur',
      detail: 'Détail',
      block: 'Étape de la méthode',
      receives: 'Reçoit',
      sends: 'Envoie',
      tested: 'La preuve',
      from: 'de',
      to: 'vers',
      none: 'rien',
      colon: ' : ',
      note: "Gris : le métier · cyan : mon cœur QA, SDET et DevOps · vert : l'IA et la preuve. Sélectionnez une étape pour voir sa preuve.",
      textVersion: 'Lire la méthode en texte',
      blocks: 'Les étapes',
    },
    flow: {
      layout: methodLayout,
      text: {
        summary:
          "La méthode Preuve d'abord en six étapes : cadrer, spécifier, orchestrer, garder, observer, prouver, puis la boucle recommence.",
        nodes: {
          cadrer: {
            title: '1 · Cadrer',
            subtitle: 'Besoin, critères',
            role: "Partir du besoin métier et poser, avec lui, les critères d'acceptation.",
            tested: 'Comités Go/No-Go ; tableaux de bord qualité de plus de 300 indicateurs chez Sonepar.',
          },
          specifier: {
            title: '2 · Spécifier',
            subtitle: "Les tests d'abord",
            role: 'Traduire ces critères en tests écrits avant le code : ils deviennent le contrat. SDET et ancien développeur, je les écris comme du code.',
            tested: 'Plus de 1 000 tests E2E Cypress chez Leetchi ; 20 parcours Playwright sur SenBimo.',
          },
          orchestrer: {
            title: '3 · Orchestrer',
            subtitle: "Agents d'IA",
            role: "J'utilise l'IA au quotidien depuis janvier 2023. Aujourd'hui, j'orchestre des agents d'IA : chacun a une tâche, un périmètre, des consignes.",
            tested: 'Claude Code, GPT, Gemini, n8n, Windsurf, Cursor.',
          },
          garder: {
            title: '4 · Garder',
            subtitle: 'Quality gates',
            role: "Les quality gates de la CI arrêtent ce qui n'est pas prêt, que le code vienne d'un humain ou d'une IA.",
            tested:
              'Tests en CI pour QA360, SenBimo, Ytosign, kalmqa-lab et ce site ; accessibilité et performance contrôlées en CI sur ce site.',
          },
          observer: {
            title: '5 · Observer',
            subtitle: 'En production',
            role: 'Superviser la production pour voir avant les clients, et trouver la cause plutôt que le symptôme.',
            tested: 'MTTR −45 % chez Kering ; Prometheus et Alertmanager dans kalmqa-lab.',
          },
          prouver: {
            title: '6 · Prouver',
            subtitle: 'Preuve, impact',
            role: "Sceller le résultat dans une preuve qu'un tiers peut vérifier, et mesurer l'effet métier.",
            tested: 'QA360 : preuves signées Ed25519 ; −40 % de régressions après livraison chez France Télévisions.',
          },
        },
        scenarios: [
          {
            title: 'Le code passe',
            states: ['Besoin', 'Spécifié', 'Produit', 'Validé', 'En production', 'Prouvé'],
            steps: [
              {
                token: 'Besoin',
                text: "Un besoin métier arrive. Je pose les critères d'acceptation avec le métier.",
                detail: 'Comités Go/No-Go, KPIs qualité.',
              },
              {
                token: 'Tests',
                text: 'Ces critères deviennent des tests, écrits avant le code : ils sont le contrat.',
                detail: 'Les tests sont du code, écrits comme tel.',
              },
              {
                token: 'Code',
                text: "J'orchestre des agents d'IA : chacun a une tâche, un périmètre, des consignes. Ils produisent le code.",
                detail: "L'IA au quotidien depuis janvier 2023, des agents aujourd'hui.",
              },
              {
                text: 'Les quality gates jouent les tests du contrat : rien ne passe sans eux, humain ou IA.',
                detail: 'Tests, accessibilité, sécurité, performance.',
              },
              {
                token: 'Version',
                text: 'En production, la supervision regarde avant les clients.',
                detail: 'MTTR −45 % chez Kering.',
              },
              {
                token: 'Preuve',
                text: "Le résultat est scellé dans une preuve vérifiable, et l'effet métier est mesuré.",
                detail: 'QA360 ; −40 % de régressions chez France Télévisions.',
              },
              {
                token: 'Mesure',
                text: "Ce qu'on mesure nourrit le besoin suivant : la boucle recommence.",
                detail: "Amélioration continue, chiffres à l'appui.",
              },
            ],
          },
          {
            title: 'Un agent se trompe',
            states: ['Livré', 'Bloqué', 'Corrigé', 'Validé', 'Prouvé'],
            steps: [
              {
                token: 'Code',
                text: "Un agent d'IA livre un code qui a l'air correct.",
                detail: "L'apparence ne suffit pas.",
              },
              {
                token: 'Bloqué',
                text: 'Un test du contrat échoue : la quality gate bloque. Rien ne part en production.',
                detail: "C'est exactement le rôle des tests écrits d'abord.",
              },
              {
                token: 'Écart',
                text: "Je renvoie l'agent sur l'écart, avec le test qui échoue comme consigne.",
                detail: 'Le test dit précisément ce qui manque.',
              },
              {
                token: 'Code',
                text: 'La nouvelle version passe toutes les portes.',
                detail: 'Mêmes portes, aucun raccourci.',
              },
              {
                token: 'Preuve',
                text: 'La preuve garde la trace : ce qui a été testé, et le verdict.',
                detail: 'Un tiers peut la vérifier, hors ligne.',
              },
            ],
          },
        ],
      },
    },
  },
  projectsSection: {
    title: 'Réalisations',
    intro:
      "Cinq produits conçus, construits et exploités de bout en bout, et un cas réel : des agents d'IA sur les tests de l'un d'eux. Chaque étude de cas commence par l'essentiel en langage courant, puis détaille l'architecture, les tests et ce qui reste à faire.",
    readCaseStudy: "Lire l'étude de cas",
    stackLabel: 'Technologies',
    audienceLabel: 'Pour qui :',
    ecosystem: {
      title: 'Trois produits qui travaillent ensemble',
      caption:
        "Chaque maillon a son étude de cas. Le cas des agents d'IA porte sur les tests de Ytosign. QA360 et Contract Reader sont des produits indépendants.",
      nodes: [
        { slug: 'senbimo', tag: 'plateforme de logement' },
        { slug: 'ytosign', tag: 'signature électronique' },
        { slug: 'kalmqa-lab', tag: 'infrastructure et supervision' },
      ],
      links: ['fait signer ses baux avec', 'déployé et supervisé par'],
      videos: {
        title: 'Les voir travailler ensemble, en production',
        play: 'Lire la vidéo',
        voice: 'voix et sous-titres',
        note: 'Tourné sur les vrais services en production, avec un dossier de démonstration aux noms fictifs.',
        items: [
          {
            title: 'La démo : un bail signé de bout en bout',
            video: {
              src: '/ecosystem/demo-fr.mp4',
              poster: '/ecosystem/demo-fr.webp',
              width: 1920,
              height: 1080,
              seconds: 76,
              description:
                "Un bail est préparé sur SenBimo puis envoyé à la signature : SenBimo le transmet à Ytosign par son API. Les locataires signent, puis la société de gestion. Le bail passe seul à « Bail signé », avec son PDF scellé, que l'on vérifie ensuite sur Ytosign. Pour finir, la sonde Prometheus de kalmqa-lab qui surveille Ytosign.",
            },
          },
          {
            title: "Sous le capot : la même signature, vue de l'intérieur",
            video: {
              src: '/ecosystem/technical-fr.mp4',
              poster: '/ecosystem/technical-fr.webp',
              width: 1920,
              height: 1080,
              seconds: 165,
              description:
                "Pour les architectes, tech leads et leads QA. L'architecture des trois produits, reliés par deux liens seulement : l'API et des webhooks signés. Puis ce qui protège la chaîne : un contrat d'API daté et surveillé contre la dérive, l'idempotence, une relève horaire, le PDF vérifié avant d'être enregistré, une version épinglée au déploiement et les alertes de kalmqa-lab. Enfin, les tests de chaque produit, avec leur dernier passage de CI.",
            },
          },
        ],
      },
    },
  },
  testing: {
    title: 'Tests automatisés',
    intro:
      "Ce que testent réellement mes produits, recompté dans leurs dépôts. Chaque ligne mène au bloc qualité de l'étude de cas, et ce qui manque est dit tel quel.",
    caption: "Chiffres mesurés le 29/11/2026 dans le dépôt de chaque produit ; le 04/12/2026 pour les agents d'IA",
    tableLabel: 'Matrice des tests par produit',
    columns: {
      product: 'Produit',
      unit: 'Unitaires et intégration',
      e2e: 'E2E Playwright',
      focus: 'Contrôles ciblés',
      ci: 'Garde-fou en CI',
    },
    none: 'Aucun',
    qualityLink: " : bloc qualité de l'étude de cas",
    site: {
      name: 'xyqo.ai (ce site)',
      coverage: {
        unit: "10 specs : FR et EN identiques, aucune donnée personnelle, chiffres de cette matrice, des récits, des schémas et des pages d'offres recoupés, lien WhatsApp sans numéro, CV PDF identique au contenu du site",
        e2e: '14 specs, sur ordinateur et sur Pixel 7',
        focus: 'axe WCAG 2.2 AA sur chaque page, en-têtes de sécurité et CSP, SEO, liens internes',
        ci: 'À chaque PR : lint, types, tests et Lighthouse CI (performance ≥ 90, le reste ≥ 95)',
      },
      title: 'Ce site est testé, et ses tests sont publics',
      text: "Les dépôts de mes produits sont privés, sauf celui de kalmqa-lab. Celui de ce site est public lui aussi : vous pouvez lire ses tests et ses runs de CI. Chaque page passe axe dans les deux langues, sur ordinateur et sur mobile.",
      excerpt: {
        ...excerptCode.site,
        caption: 'Extrait : axe sur chaque page, dans chaque langue, sur ordinateur et sur Pixel 7.',
      },
      repoLabel: 'Lire les tests sur GitHub',
      ciLabel: 'Voir les runs de CI',
    },
  },
  expertise: {
    title: "Ce que j'apporte",
    intro: 'Cinq piliers, une même exigence : une qualité mesurable, de la conception à la production.',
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
      {
        title: "Orchestration d'IA",
        items: [
          "L'IA au quotidien depuis janvier 2023 ; aujourd'hui, des agents d'IA avec Claude Code, GPT, Gemini, Cursor, Windsurf, n8n",
          'Une tâche, un périmètre et des consignes par agent',
          "Le code écrit par l'IA passe les mêmes quality gates et la même revue",
          'Quand un agent se trompe, le test qui échoue devient sa consigne',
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
    clients: {
      title: 'Mes interventions',
      pause: 'Pause',
      play: 'Lecture',
    },
    entries: [
      {
        period: "2025 — aujourd'hui",
        role: 'Fondateur',
        org: 'XYQO · QA360',
        summary:
          'Mission Believe (oct. 2025 – janv. 2026) : stack Playwright montée de zéro. Conception et exploitation de mes produits : QA360, SenBimo, Ytosign, kalmqa-lab.',
      },
      {
        period: 'oct. 2022 — nov. 2025',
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
    intro: "D'autres extraits de recommandations LinkedIn, dans leur langue d'origine.",
    seeAll: 'Voir toutes les recommandations sur LinkedIn',
  },
  offers: {
    title: 'Offres sur mesure',
    intro: 'Chaque accompagnement part de votre contexte : votre équipe, votre produit, vos contraintes de livraison.',
    productTitle: 'Pour votre produit',
    items: [
      {
        slug: 'quality-audit',
        title: 'Audit qualité',
        text: 'Un état des lieux de vos tests, de votre CI et de votre production, pour savoir où sont les risques et par quoi commencer.',
        deliverables: [
          'Cartographie des risques et des tests existants',
          "Plan d'action priorisé",
          "Restitution à l'équipe et aux décideurs",
        ],
      },
      {
        slug: 'quality-gates',
        title: 'Quality gates dans la CI',
        text: "Des contrôles automatiques qui bloquent une mise en production à risque, avec des preuves lisibles par toute l'équipe.",
        deliverables: [
          'Tests automatisés branchés sur la CI (Playwright, Cypress, k6)',
          'Seuils qui bloquent un déploiement à risque',
          'Tableaux de bord et preuve de chaque livraison',
        ],
      },
      {
        slug: 'ai-guardrails',
        title: "Garde-fous pour coder avec l'IA",
        text: "La méthode Preuve d'abord appliquée à votre équipe : l'IA accélère, les tests et les preuves gardent la production.",
        deliverables: [
          'Règles de revue pour le code écrit par des agents',
          'Tests qui protègent le comportement attendu',
          "Accompagnement de l'équipe sur la méthode",
        ],
      },
      {
        slug: 'lead-qa',
        title: 'Lead QA dans votre équipe',
        text: 'Prendre le rôle de Lead QA ou de coach dans votre équipe, en mission ou en poste.',
        deliverables: [
          'Stratégie de test et gouvernance qualité',
          'Montée en compétence des équipes',
          'Indicateurs qualité suivis dans la durée',
        ],
      },
    ],
    teams: {
      title: 'Pour vos équipes et vos consultants',
      intro: "Entreprises et ESN : je fais monter vos équipes en compétence sur votre propre code, jusqu'à ce qu'elles avancent seules.",
      items: [
        {
          slug: 'ai-agents-training',
          title: "Tester et livrer avec des agents d'IA",
          text: "Garder la main sur le code écrit par des agents : cadrer, spécifier, garder et prouver, avec la méthode Preuve d'abord.",
          deliverables: [
            'Des ateliers pratiques sur votre code',
            'Les garde-fous de la méthode, adaptés à votre CI',
            "Une équipe capable de prouver ce qu'elle livre",
          ],
        },
        {
          slug: 'playwright-training',
          title: 'Automatisation avec Playwright',
          text: 'Des testeurs manuels aux automaticiens : Playwright en TypeScript, branché sur votre CI.',
          deliverables: [
            'Un parcours progressif, du premier test à la CI',
            'Des exercices sur kalmqa-lab, puis sur votre application',
            "Revue de code et suivi jusqu'à l'autonomie",
          ],
        },
        {
          slug: 'k6-training',
          title: 'Tests de performance avec k6',
          text: 'Savoir si votre application tient la charge avant vos clients : scénarios k6, seuils dans la CI, résultats lus dans Grafana.',
          deliverables: [
            'Des scénarios de charge sur vos parcours critiques',
            'Des seuils de performance qui bloquent un déploiement à risque',
            'Une équipe qui sait lire et expliquer les résultats',
          ],
        },
      ],
      proofLabel: 'Déjà fait :',
      proof:
        '4 squads coachées chez Sonepar · une équipe montée en compétence sur Playwright en deux mois chez Believe · latence P95 divisée par 3 sous charge chez Leetchi, avec k6 et Grafana',
      format:
        'En entreprise ou en ESN, sur site ou à distance, avant ou pendant une mission. Durée et tarif selon le nombre de personnes et leur niveau de départ.',
    },
    deliverablesLabel: 'Ce que vous obtenez',
    more: "Voir l'offre",
    terms:
      'Durée et tarif sur mesure : ils dépendent de votre cahier des charges, ou de la fiche de poste pour un recrutement.',
    cta: 'Décrire votre besoin',
  },
  offerPage: {
    back: '← Toutes les offres',
    audience: 'Pour qui',
    format: 'Format',
    overview: 'En bref',
    before: "Aujourd'hui",
    after: 'Avec cette offre',
    steps: 'Le déroulé',
    step: 'Étape',
    deliverables: 'Ce que vous obtenez',
    tools: 'Outils',
    proof: 'Déjà fait',
    prerequisites: 'De votre côté',
    terms: 'Durée et tarif sur mesure\u00a0: ils dépendent de votre cahier des charges.',
    videoNote: 'Mise en scène : interface et données fictives.',
    offerNav: 'Autres offres',
    previous: 'Offre précédente',
    next: 'Offre suivante',
    ctaTitle: 'Parlons de votre contexte',
    ctaText: 'Décrivez votre besoin, ou réservez un échange de 30 minutes : je vous dis par quoi commencer.',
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
    whatsapp: 'Écrire sur WhatsApp',
  },
  caseStudy: {
    back: '← Toutes les réalisations',
    role: 'Rôle',
    period: 'Période',
    links: 'Liens',
    codeOnRequest: 'code présenté sur demande',
    media: 'Aperçu',
    skipToTechnical: "Profil technique ? Passer directement à l'architecture et aux tests",
    overview: 'En bref',
    audience: 'Pour qui',
    before: 'Avant',
    after: 'Avec',
    context: 'Fil rouge :',
    howItWorks: 'Comment ça marche',
    step: 'Étape',
    shotNote: 'Capture réelle, données fictives. Cliquer pour agrandir.',
    shotNotePublic: "Capture réelle d'une page publique. Cliquer pour agrandir.",
    videoPlay: 'Lire la vidéo',
    videoSilent: 'sans son',
    videoNote: 'Prises réelles du produit, données fictives.',
    decisions: 'Mes choix, et pourquoi',
    demonstrates: 'Ce que ça démontre',
    forRecruiter: 'Pour un recruteur',
    forClient: 'Pour votre projet',
    glossary: 'Lexique',
    underTheHood: 'Sous le capot',
    underTheHoodIntro:
      "Pour les profils techniques : le problème en détail, l'architecture, les tests, la CI et ce qui reste à faire.",
    problem: 'Le problème',
    built: "Ce que j'ai construit",
    architecture: 'Architecture',
    flow: {
      scenarios: 'Parcours',
      states: "États de l'objet",
      current: 'en cours',
      region: "Schéma d'architecture, défilable sur petit écran",
      play: 'Lecture',
      pause: 'Pause',
      previous: 'Précédent',
      next: 'Suivant',
      steps: 'Étapes',
      step: 'étape',
      of: 'sur',
      detail: 'Détail technique',
      block: 'Bloc',
      receives: 'Reçoit',
      sends: 'Envoie',
      tested: "Comment c'est testé",
      from: 'de',
      to: 'vers',
      none: 'rien',
      colon: ' : ',
      note: 'Rôles et flux uniquement : ni code, ni règle métier, ni réglage de sécurité. Sélectionnez un bloc pour voir son rôle.',
      textVersion: 'Lire les parcours en texte',
      blocks: 'Les blocs',
    },
    stack: 'Technologies',
    quality: 'Qualité et fiabilité',
    terminalCaption: 'Sortie réelle de la commande',
    excerpt: 'Extrait de test',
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
    tagline: "XYQO — la qualité, preuves à l'appui",
    rights: 'Tous droits réservés.',
  },
};
