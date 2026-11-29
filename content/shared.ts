import type { Recommendation } from './types';

export const SITE_URL = 'https://www.xyqo.ai';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/diopbassirou/';
export const LINKEDIN_RECOMMENDATIONS_URL = 'https://www.linkedin.com/in/diopbassirou/details/recommendations/';
export const GITHUB_ORG_URL = 'https://github.com/xyqotech';
/** Dépôt public de ce site : la seule suite de tests qu'un visiteur peut lire lui-même. */
export const SITE_TESTS_URL = 'https://github.com/xyqotech/xyqo-home/tree/main/tests';
export const SITE_CI_URL = 'https://github.com/xyqotech/xyqo-home/actions/workflows/ci.yml';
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
