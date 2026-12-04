import type { Locale } from '../lib/i18n';
import type { ClientLogo, Recommendation } from './types';

export const SITE_URL = 'https://www.xyqo.ai';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/diopbassirou/';
export const LINKEDIN_RECOMMENDATIONS_URL = 'https://www.linkedin.com/in/diopbassirou/details/recommendations/';
export const GITHUB_ORG_URL = 'https://github.com/xyqotech';
/** Dépôt public de ce site : la seule suite de tests qu'un visiteur peut lire lui-même. */
export const SITE_TESTS_URL = 'https://github.com/xyqotech/xyqo-home/tree/main/tests';
export const SITE_CI_URL = 'https://github.com/xyqotech/xyqo-home/actions/workflows/ci.yml';
export const CONTACT_EMAIL = 'bassirou@xyqo.ai';
/** Un CV par langue, généré à partir du contenu du site par « npm run cv:pdf ». */
export const cvPath = (locale: Locale): string => `/cv/bassirou-diop-cv-${locale}.pdf`;
/**
 * Page publique de réservation « Échange de 30 min » (Google Agenda, Google Meet) : lun.–ven. 9 h–12 h et 14 h–18 h,
 * heure de Paris, créée le 01/12/2026. Elle n'affiche aucune adresse e-mail.
 */
export const BOOKING_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ066pRCmQj6fO2MiuGnF4giR-dv4nMDkn92is83b2igRjkSPrFbiOPUcu003OOapLa3sFTVLkOC';

/**
 * Entreprises du parcours, de la plus récente à la plus ancienne, pour le bandeau qui défile.
 * Logos officiels (Wikimedia Commons et Wikipédia, 01/12/2026), nettoyés de tout script et affichés en blanc ;
 * affichage autorisé par Bassirou le 01/12/2026.
 */
export const clientLogos: ClientLogo[] = [
  { name: 'Believe', src: '/clients/believe.webp', ratio: 4.492, height: 26 },
  { name: 'France Télévisions', src: '/clients/france-televisions.svg', ratio: 5.772, height: 24 },
  { name: 'Leetchi', src: '/clients/leetchi.webp', ratio: 3.707, height: 28 },
  { name: 'Publicis Sapient', src: '/clients/publicis-sapient.svg', ratio: 1.841, height: 40 },
  { name: 'Sonepar', src: '/clients/sonepar.svg', ratio: 4.3, height: 32 },
  { name: 'Kering', src: '/clients/kering.svg', ratio: 2.969, height: 34 },
  { name: 'Chronopost', src: '/clients/chronopost.svg', ratio: 4.615, height: 26 },
  { name: 'Orange', src: '/clients/orange.svg', ratio: 1, height: 40 },
  { name: 'Enedis', src: '/clients/enedis.webp', ratio: 4.692, height: 24 },
  { name: 'Renault', src: '/clients/renault.svg', ratio: 2.174, height: 36 },
  { name: 'Crédit Agricole SA', src: '/clients/credit-agricole.svg', ratio: 4.548, height: 28 },
];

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
