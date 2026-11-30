import type { HomeContent } from './types';
import { excerptCode } from './test-excerpts';

export const homeFr: HomeContent = {
  locale: 'fr',
  meta: {
    title: 'Bassirou Diop — Lead & Coach QA, SDET QA Architect',
    description:
      "Portfolio de Bassirou Diop : qualité et fiabilité à l'échelle, automatisation des tests, CI/CD et observabilité. Cinq réalisations détaillées : QA360, SenBimo, Ytosign, kalmqa-lab et Contract Reader.",
  },
  nav: {
    projects: 'Réalisations',
    tests: 'Tests',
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
      { value: '10+', label: "ans d'assurance qualité", source: 'CV, novembre 2026' },
      { value: '−40 %', label: 'de régressions post-déploiement', source: 'France Télévisions, 2023–2025 (CV)' },
      { value: '1 000+', label: 'tests E2E Cypress', source: 'Leetchi, 2022–2023 (LinkedIn)' },
      { value: '−45 %', label: 'de MTTR', source: 'Kering, 2018–2020 (LinkedIn)' },
    ],
    metricsSourceLabel: 'Source :',
    ctaJob: 'Un poste ?',
    ctaMission: 'Une mission ?',
  },
  projectsSection: {
    title: 'Réalisations',
    intro:
      "Cinq produits conçus, construits et exploités de bout en bout. Chaque étude de cas commence par l'essentiel en langage courant, puis détaille l'architecture, les tests et ce qui reste à faire.",
    readCaseStudy: "Lire l'étude de cas",
    stackLabel: 'Technologies',
    audienceLabel: 'Pour qui :',
    ecosystem: {
      title: 'Trois produits qui travaillent ensemble',
      caption: 'Chaque maillon a son étude de cas. QA360 et Contract Reader sont des produits indépendants.',
      nodes: [
        { slug: 'senbimo', tag: 'plateforme de logement' },
        { slug: 'ytosign', tag: 'signature électronique' },
        { slug: 'kalmqa-lab', tag: 'infrastructure et supervision' },
      ],
      links: ['fait signer ses baux avec', 'déployé et supervisé par'],
    },
  },
  testing: {
    title: 'Tests automatisés',
    intro:
      "Ce que testent réellement mes produits, recompté dans leurs dépôts. Chaque ligne mène au bloc qualité de l'étude de cas, et ce qui manque est dit tel quel.",
    caption: 'Chiffres mesurés le 29/11/2026 dans le dépôt de chaque produit',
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
        unit: '7 specs de contenu : FR et EN identiques, aucune donnée personnelle, chiffres de cette matrice, des récits et des schémas recoupés',
        e2e: '11 specs, sur ordinateur et sur Pixel 7',
        focus: 'axe WCAG 2.2 AA sur chaque page, en-têtes de sécurité et CSP, SEO, liens internes',
        ci: 'À chaque PR : lint, types, tests et Lighthouse CI (performance ≥ 90, le reste ≥ 95)',
      },
      title: 'Ce site est testé, et ses tests sont publics',
      text: "Les dépôts de mes produits sont privés. Celui de ce site ne l'est pas : vous pouvez lire ses tests et ses runs de CI. Chaque page passe axe dans les deux langues, sur ordinateur et sur mobile.",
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
    tagline: 'Qualité et fiabilité, de la conception à la production.',
    rights: 'Tous droits réservés.',
  },
};
