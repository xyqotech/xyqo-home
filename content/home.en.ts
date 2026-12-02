import type { HomeContent } from './types';
import { excerptCode } from './test-excerpts';
import { methodLayout } from './flow-layouts';

export const homeEn: HomeContent = {
  locale: 'en',
  meta: {
    title: 'Bassirou Diop — Lead QA, SDET, QA Architect',
    description:
      'With or without AI, I guarantee what goes into production, and I prove it. Lead QA, SDET and QA Architect with a DevOps mindset: my method, my tests and five detailed projects (QA360, SenBimo, Ytosign, kalmqa-lab, Contract Reader).',
  },
  nav: {
    missions: 'Clients',
    projects: 'Projects',
    tests: 'Tests',
    expertise: 'Expertise',
    career: 'Career',
    offers: 'Offers',
    contact: 'Contact',
    menuLabel: 'Main navigation',
    languageLabel: 'Language',
    skipToContent: 'Skip to content',
  },
  hero: {
    name: 'Bassirou Diop',
    title: 'Lead QA · SDET · QA Architect',
    promise: 'With or without AI, I guarantee what goes into production, and I prove it.',
    terminalLine: '~/xyqo $ ls products/ → qa360 senbimo ytosign kalmqa-lab contract-reader',
    traits: [
      { label: 'DevOps mindset', detail: 'CI/CD, monitoring' },
      { label: 'Former developer', detail: '2009–2012' },
      { label: 'Business-centric', detail: 'measured results' },
      { label: 'AI orchestrator', detail: 'since January 2023' },
    ],
    metrics: [
      { value: '10+', label: 'years in quality assurance', source: 'Résumé, November 2026' },
      { value: '−40%', label: 'post-release regressions', source: 'France Télévisions, 2023–2025 (résumé)' },
      { value: '1,000+', label: 'Cypress E2E tests', source: 'Leetchi, 2022–2023 (LinkedIn)' },
      { value: '−45%', label: 'MTTR', source: 'Kering, 2018–2020 (LinkedIn)' },
    ],
    metricsSourceLabel: 'Source:',
    ctaJob: 'Hiring?',
    ctaMission: 'Consulting?',
    ctaCall: 'Book a 30-minute call',
  },
  missions: {
    title: 'Client engagements',
    intro: 'What I did, what it changed, and what my clients say about it. Figures come from my résumé and LinkedIn.',
    items: [
      {
        company: 'France Télévisions',
        role: 'QA Lead',
        period: '2023 – 2025',
        text: 'Quality governance for a multi-channel OTT platform, Cypress and Playwright suites in CI/CD.',
        result: '−40%',
        resultDetail: 'post-release regressions',
      },
      {
        company: 'Leetchi',
        role: 'Senior QA Automation',
        period: '2022 – 2023',
        text: 'Cypress framework with 1,000+ E2E tests, k6 and Grafana stack.',
        result: 'P95 ÷ 3',
        resultDetail: 'latency cut threefold under load',
      },
      {
        company: 'Kering',
        role: 'Lead QA Middleware',
        period: '2018 – 2020',
        text: 'Automated the Galassia gateway (Selenium and Cucumber) on 150 million Kafka messages a day.',
        result: '−45%',
        resultDetail: 'MTTR, zero critical regression over a 12-month migration',
      },
      {
        company: 'Believe',
        role: 'Playwright engagement',
        period: '2025 – 2026',
        text: "Playwright stack built from scratch and integrated into the team's QA ecosystem.",
        result: '2 months',
        resultDetail: 'to upskill the team on Playwright',
      },
    ],
  },
  method: {
    title: 'My method: Proof First',
    intro:
      'Six steps, always the same, from business need to proof. The second journey shows what happens when an AI agent gets it wrong.',
    labels: {
      scenarios: 'Journeys',
      states: "The item's states",
      current: 'current',
      region: 'Method diagram, scrollable on small screens',
      play: 'Play',
      pause: 'Pause',
      previous: 'Previous',
      next: 'Next',
      steps: 'Steps',
      step: 'step',
      of: 'of',
      detail: 'Detail',
      block: 'Step of the method',
      receives: 'Receives',
      sends: 'Sends',
      tested: 'The proof',
      from: 'from',
      to: 'to',
      none: 'nothing',
      colon: ': ',
      note: 'Grey: the business · cyan: my QA, SDET and DevOps core · green: AI and proof. Select a step to see its proof.',
      textVersion: 'Read the method as text',
      blocks: 'The steps',
    },
    flow: {
      layout: methodLayout,
      text: {
        summary:
          'The Proof First method in six steps: frame, specify, orchestrate, guard, observe, prove, then the loop starts again.',
        nodes: {
          cadrer: {
            title: '1 · Frame',
            subtitle: 'Need, criteria',
            role: 'Start from the business need and set the acceptance criteria with it.',
            tested: 'Go/No-Go committees; quality dashboards covering 300+ metrics at Sonepar.',
          },
          specifier: {
            title: '2 · Specify',
            subtitle: 'Tests first',
            role: 'Turn those criteria into tests written before the code: they become the contract. As an SDET and former developer, I write them as code.',
            tested: '1,000+ Cypress E2E tests at Leetchi; 20 Playwright journeys on SenBimo.',
          },
          orchestrer: {
            title: '3 · Orchestrate',
            subtitle: 'AI agents',
            role: 'Since January 2023, I have orchestrated AI agents: each gets a task, a scope and instructions.',
            tested: 'Claude Code, GPT, Gemini, n8n, Windsurf, Cursor.',
          },
          garder: {
            title: '4 · Guard',
            subtitle: 'Quality gates',
            role: "CI quality gates stop whatever isn't ready, whether the code comes from a person or an AI.",
            tested:
              'Tests in CI for QA360, SenBimo, Ytosign, kalmqa-lab and this site; accessibility and performance checked in CI on this site.',
          },
          observer: {
            title: '5 · Observe',
            subtitle: 'In production',
            role: 'Monitor production to see problems before customers do, and find the cause rather than the symptom.',
            tested: '−45% MTTR at Kering; Prometheus and Alertmanager in kalmqa-lab.',
          },
          prouver: {
            title: '6 · Prove',
            subtitle: 'Proof, impact',
            role: 'Seal the result in a proof a third party can verify, and measure the business impact.',
            tested: 'QA360: Ed25519-signed proofs; −40% post-release regressions at France Télévisions.',
          },
        },
        scenarios: [
          {
            title: 'The code passes',
            states: ['Need', 'Specified', 'Produced', 'Validated', 'In production', 'Proven'],
            steps: [
              {
                token: 'Need',
                text: 'A business need comes in. I set the acceptance criteria with the business.',
                detail: 'Go/No-Go committees, quality KPIs.',
              },
              {
                token: 'Tests',
                text: 'Those criteria become tests, written before the code: they are the contract.',
                detail: 'Tests are code, written as such.',
              },
              {
                token: 'Code',
                text: 'I orchestrate AI agents: each gets a task, a scope and instructions. They produce the code.',
                detail: 'Since January 2023.',
              },
              {
                text: "Quality gates run the contract's tests: nothing gets through without them, human or AI.",
                detail: 'Tests, accessibility, security, performance.',
              },
              {
                token: 'Release',
                text: 'In production, monitoring watches before customers do.',
                detail: '−45% MTTR at Kering.',
              },
              {
                token: 'Proof',
                text: 'The result is sealed in a verifiable proof, and the business impact is measured.',
                detail: 'QA360; −40% regressions at France Télévisions.',
              },
              {
                token: 'Measure',
                text: 'What we measure feeds the next need: the loop starts again.',
                detail: 'Continuous improvement, backed by numbers.',
              },
            ],
          },
          {
            title: 'An agent gets it wrong',
            states: ['Delivered', 'Blocked', 'Fixed', 'Validated', 'Proven'],
            steps: [
              {
                token: 'Code',
                text: 'An AI agent delivers code that looks right.',
                detail: "Looking right isn't enough.",
              },
              {
                token: 'Blocked',
                text: 'A contract test fails: the quality gate blocks it. Nothing goes to production.',
                detail: 'That is exactly what tests written first are for.',
              },
              {
                token: 'Gap',
                text: 'I send the agent back to the gap, with the failing test as its instruction.',
                detail: 'The test says exactly what is missing.',
              },
              {
                token: 'Code',
                text: 'The new version passes every gate.',
                detail: 'Same gates, no shortcut.',
              },
              {
                token: 'Proof',
                text: 'The proof keeps the record: what was tested, and the verdict.',
                detail: 'A third party can verify it offline.',
              },
            ],
          },
        ],
      },
    },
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
        unit: '8 specs: identical FR and EN, no personal data, the figures in this matrix, the stories and the diagrams cross-checked, a WhatsApp link without a number',
        e2e: '13 specs, on desktop and Pixel 7',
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
    intro: 'Five pillars, one standard: measurable quality, from design to production.',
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
      {
        title: 'AI orchestration',
        items: [
          'AI agents daily since January 2023: Claude Code, GPT, Gemini, Cursor, Windsurf, n8n',
          'One task, one scope and clear instructions per agent',
          'AI-written code goes through the same quality gates and the same review',
          'When an agent gets it wrong, the failing test becomes its instruction',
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
    clients: {
      title: "Companies I've worked with",
      pause: 'Pause',
      play: 'Play',
    },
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
    intro: 'More excerpts from LinkedIn recommendations, in their original language.',
    seeAll: 'See all recommendations on LinkedIn',
  },
  offers: {
    title: 'Tailored offers',
    intro: 'Every engagement starts from your context: your team, your product, your delivery constraints.',
    productTitle: 'For your product',
    items: [
      {
        title: 'Quality audit',
        text: 'A review of your tests, your CI and your production, to see where the risks are and where to start.',
        deliverables: [
          'Map of risks and existing tests',
          'Prioritised action plan',
          'Debrief for the team and decision-makers',
        ],
      },
      {
        title: 'Quality gates in CI',
        text: 'Automated checks that block a risky release, with evidence the whole team can read.',
        deliverables: [
          'Automated tests wired into CI (Playwright, Cypress, k6)',
          'Thresholds that block a risky deployment',
          'Dashboards and evidence for every release',
        ],
      },
      {
        title: 'Guardrails for coding with AI',
        text: 'The Proof First method applied to your team: AI speeds things up, tests and evidence protect production.',
        deliverables: [
          'Review rules for code written by agents',
          'Tests that protect the expected behaviour',
          'Coaching the team on the method',
        ],
      },
      {
        title: 'Lead QA on your team',
        text: 'Taking the Lead QA or coach role in your team, as a contractor or an employee.',
        deliverables: [
          'Test strategy and quality governance',
          'Upskilling the teams',
          'Quality indicators tracked over time',
        ],
      },
    ],
    teams: {
      title: 'For your teams and consultants',
      intro: 'Companies and consulting firms: I upskill your teams on your own code, until they can carry on alone.',
      items: [
        {
          title: 'Testing and shipping with AI agents',
          text: 'Keep control of code written by agents: frame, specify, guard and prove, with the Proof First method.',
          deliverables: [
            'Hands-on workshops on your code',
            "The method's guardrails, adapted to your CI",
            'A team that can prove what it ships',
          ],
        },
        {
          title: 'Automation with Playwright',
          text: 'From manual testers to automation engineers: Playwright in TypeScript, wired into your CI.',
          deliverables: [
            'A step-by-step path, from the first test to CI',
            'Exercises on kalmqa-lab, then on your application',
            'Code reviews and follow-up until the team is autonomous',
          ],
        },
        {
          title: 'Performance testing with k6',
          text: 'Know whether your application holds the load before your customers do: k6 scenarios, thresholds in CI, results read in Grafana.',
          deliverables: [
            'Load scenarios on your critical journeys',
            'Performance thresholds that block a risky deployment',
            'A team that can read and explain the results',
          ],
        },
      ],
      proofLabel: 'Already done:',
      proof:
        '4 squads coached at Sonepar · a team upskilled on Playwright in two months at Believe · P95 latency cut threefold under load at Leetchi, with k6 and Grafana',
      format:
        'At companies or consulting firms, on site or remote, before or during an engagement. Duration and rate depend on the number of people and their starting level.',
    },
    deliverablesLabel: 'What you get',
    terms: 'Duration and rate are tailored: they depend on your specifications, or on the job description for a hire.',
    cta: 'Describe your needs',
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
    whatsapp: 'Message me on WhatsApp',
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
    videoPlay: 'Play the video',
    videoSilent: 'no sound',
    videoNote: 'Real footage of the product, fictional data.',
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
