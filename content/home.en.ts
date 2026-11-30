import type { HomeContent } from './types';
import { excerptCode } from './test-excerpts';

export const homeEn: HomeContent = {
  locale: 'en',
  meta: {
    title: 'Bassirou Diop — Lead & Coach QA, SDET QA Architect',
    description:
      "Bassirou Diop's portfolio: reliability and quality at scale, test automation, CI/CD and observability. Five detailed projects: QA360, SenBimo, Ytosign, kalmqa-lab and Contract Reader.",
  },
  nav: {
    projects: 'Projects',
    tests: 'Tests',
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
      { value: '10+', label: 'years in quality assurance', source: 'Résumé, November 2026' },
      { value: '−40%', label: 'post-release regressions', source: 'France Télévisions, 2023–2025 (résumé)' },
      { value: '1,000+', label: 'Cypress E2E tests', source: 'Leetchi, 2022–2023 (LinkedIn)' },
      { value: '−45%', label: 'MTTR', source: 'Kering, 2018–2020 (LinkedIn)' },
    ],
    metricsSourceLabel: 'Source:',
    ctaJob: 'Hiring?',
    ctaMission: 'Consulting?',
  },
  projectsSection: {
    title: 'Projects',
    intro:
      'Five products designed, built and run end to end. Each case study starts with the essentials in plain language, then covers the architecture, the tests and what is left to do.',
    readCaseStudy: 'Read the case study',
    stackLabel: 'Technologies',
    audienceLabel: "Who it's for:",
    ecosystem: {
      title: 'Three products that work together',
      caption: 'Each link has its own case study. QA360 and Contract Reader are standalone products.',
      nodes: [
        { slug: 'senbimo', tag: 'housing platform' },
        { slug: 'ytosign', tag: 'electronic signature' },
        { slug: 'kalmqa-lab', tag: 'infrastructure and monitoring' },
      ],
      links: ['signs its leases with', 'deployed and monitored by'],
    },
  },
  testing: {
    title: 'Test automation',
    intro:
      "What my products actually test, recounted in their repositories. Each row leads to the case study's quality section, and what is missing is stated as such.",
    caption: "Figures measured on 2026-11-29 in each product's repository",
    tableLabel: 'Test matrix by product',
    columns: {
      product: 'Product',
      unit: 'Unit and integration',
      e2e: 'Playwright E2E',
      focus: 'Targeted checks',
      ci: 'CI gate',
    },
    none: 'None',
    qualityLink: ': case study quality section',
    site: {
      name: 'xyqo.ai (this site)',
      coverage: {
        unit: "7 content specs: identical FR and EN, no personal data, the figures in this matrix, the stories and the diagrams cross-checked",
        e2e: '11 specs, on desktop and Pixel 7',
        focus: 'axe WCAG 2.2 AA on every page, security headers and CSP, SEO, internal links',
        ci: 'On every PR: lint, types, tests and Lighthouse CI (performance ≥ 90, the rest ≥ 95)',
      },
      title: 'This site is tested, and its tests are public',
      text: "My products' repositories are private. This site's is not: you can read its tests and its CI runs. Every page passes axe in both languages, on desktop and on mobile.",
      excerpt: {
        ...excerptCode.site,
        caption: 'Excerpt: axe on every page, in every language, on desktop and Pixel 7.',
      },
      repoLabel: 'Read the tests on GitHub',
      ciLabel: 'See the CI runs',
    },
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
    skipToTechnical: 'Technical reader? Skip straight to the architecture and the tests',
    overview: 'At a glance',
    audience: "Who it's for",
    before: 'Before',
    after: 'With',
    context: 'Common thread:',
    howItWorks: 'How it works',
    step: 'Step',
    shotNote: 'Real screenshot, fictional data. Click to enlarge.',
    shotNotePublic: 'Real screenshot of a public page. Click to enlarge.',
    decisions: 'My choices, and why',
    demonstrates: 'What it shows',
    forRecruiter: 'For a recruiter',
    forClient: 'For your project',
    glossary: 'Glossary',
    underTheHood: 'Under the hood',
    underTheHoodIntro:
      'For technical readers: the problem in detail, the architecture, the tests, the CI and what is left to do.',
    problem: 'The problem',
    built: 'What I built',
    architecture: 'Architecture',
    flow: {
      scenarios: 'Journeys',
      states: "The item's states",
      current: 'current',
      region: 'Architecture diagram, scrollable on small screens',
      play: 'Play',
      pause: 'Pause',
      previous: 'Previous',
      next: 'Next',
      steps: 'Steps',
      step: 'step',
      of: 'of',
      detail: 'Technical detail',
      block: 'Block',
      receives: 'Receives',
      sends: 'Sends',
      tested: 'How it is tested',
      from: 'from',
      to: 'to',
      none: 'nothing',
      colon: ': ',
      note: 'Roles and flows only: no code, no business rules, no security settings. Select a block to see its role.',
      textVersion: 'Read the journeys as text',
      blocks: 'The blocks',
    },
    stack: 'Technologies',
    quality: 'Quality and reliability',
    terminalCaption: 'Actual command output',
    excerpt: 'Test excerpt',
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
