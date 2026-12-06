import type { Locale } from '../lib/i18n';

/**
 * Dans l'ordre de l'accueil. « agents-playwright » n'est pas un produit : c'est un parcours enregistré sur les tests
 * de Ytosign. Il vient après la chaîne SenBimo → Ytosign → kalmqa-lab, qui reste d'un seul tenant.
 */
export const projectSlugs = [
  'qa360',
  'senbimo',
  'ytosign',
  'kalmqa-lab',
  'agents-playwright',
  'contract-reader',
] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

/**
 * Les offres, dans l'ordre de l'accueil : d'abord pour le produit du client, puis pour ses équipes.
 * Le même identifiant, en anglais, dans les deux langues : /fr/offers/quality-audit et /en/offers/quality-audit.
 */
export const offerSlugs = [
  'quality-audit',
  'quality-gates',
  'ai-guardrails',
  'lead-qa',
  'ai-agents-training',
  'playwright-training',
  'k6-training',
] as const;
export type OfferSlug = (typeof offerSlugs)[number];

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

/** Logo d'une entreprise du parcours, pour le bandeau qui défile (fichier dans public/clients). */
export interface ClientLogo {
  name: string;
  src: string;
  /** Largeur sur hauteur du fichier. */
  ratio: number;
  /** Hauteur affichée en pixels : réglée à l'œil pour que les logos pèsent pareil. */
  height: number;
}

/**
 * Mission chez un client, racontée en trois temps : ce que j'ai fait, le résultat, la recommandation.
 * Chiffres déjà publiés (CV, LinkedIn, parcours) ; la recommandation est reprise de `recommendations` par l'entreprise.
 */
export interface ClientMission {
  company: string;
  role: string;
  period: string;
  text: string;
  result: string;
  resultDetail: string;
}

export interface Offer {
  /** La page de l'offre, /<langue>/offers/<slug>, quand elle existe (voir content/offers.<langue>.ts). */
  slug: OfferSlug;
  title: string;
  text: string;
  deliverables: string[];
}

/** Un livrable d'une offre : le titre est celui de la carte de l'accueil, le texte dit sa forme concrète. */
export interface OfferDeliverable {
  title: string;
  text: string;
}

/** Une preuve déjà publiée sur le site (une mission, une étude de cas), avec le lien qui la montre. */
export interface OfferProof {
  title: string;
  text: string;
  /** Lien interne, sans la langue : « #missions » (accueil) ou « /projects/qa360 ». */
  href: string;
}

/**
 * Page d'une offre : le gabarit des études de cas, sans la partie technique.
 * Le titre, l'accroche et la liste des livrables viennent de la carte de l'accueil (content/home.<langue>.ts) :
 * une seule source pour la carte et la page. Jamais de prix ni de durée.
 */
export interface OfferPage {
  /** Pour qui : repère de l'en-tête et première carte « En bref ». */
  audience: string;
  /** Format : en mission, sur site ou à distance… */
  format: string;
  /** La situation du client aujourd'hui. */
  before: string;
  /** Ce que l'offre change. */
  after: string;
  /** Le déroulé, avec les mêmes pictogrammes que la vidéo. */
  steps: StoryStep[];
  /** Un par livrable de la carte, dans le même ordre. */
  deliverables: OfferDeliverable[];
  tools: string[];
  /** Déjà fait : seulement des faits et des chiffres que le site publie déjà. */
  proof: OfferProof[];
  /** Ce qu'il faut côté client pour démarrer. */
  prerequisites: string[];
  /** Remplace la phrase commune sur la durée et le tarif : seul le Lead QA parle aussi de recrutement. */
  terms?: string;
  /** Vidéo commerciale muette, composée (pas de prise réelle) : sa légende le dit. */
  video?: CaseVideo;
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

/**
 * Vidéo muette d'une étude de cas, montée à partir de vraies prises sur une instance jetable, avec des données fictives.
 * Une version par langue. La page affiche l'image d'affiche et un bouton : le MP4 n'est chargé qu'au clic.
 */
export interface CaseVideo {
  /** Sous public/, ex. /projects/ytosign/video-fr.mp4 */
  src: string;
  /** Image d'affiche WebP, même format que la vidéo. */
  poster: string;
  width: number;
  height: number;
  /** Durée en secondes entières, arrondie vers le bas comme l'affichent les lecteurs, annoncée sur le bouton. */
  seconds: number;
  /** Ce que montre la vidéo, affiché sous elle (WCAG 1.2.1 : alternative à une vidéo sans son). */
  description: string;
  /** Légende propre à cette vidéo, à la place de la légende commune (« prises réelles, données fictives »). */
  note?: string;
}

/**
 * Vidéo du bloc « Trois produits qui travaillent ensemble » : tournée en production, avec voix et sous-titres incrustés.
 * Le même fichier sert au site et à LinkedIn : il n'est pas réencodé, d'où sa taille (jusqu'à 18 Mo, chargé au clic).
 */
export interface EcosystemVideo {
  /** Titre affiché au-dessus du lecteur. */
  title: string;
  video: CaseVideo;
}

/** Une ligne de la matrice des tests : ce qui est réellement testé, couche par couche. */
export interface TestCoverage {
  unit: string;
  e2e: string;
  focus: string;
  ci: string;
}

/** Extrait d'un vrai fichier de test, recopié tel quel (seule l'indentation commune est retirée). */
export interface CodeExcerpt {
  file: string;
  code: string;
  caption: string;
}

/** Pictogrammes disponibles pour les étapes « Comment ça marche » (voir components/portfolio/StoryIcon.tsx). */
export const storyIcons = [
  'install',
  'terminal',
  'share',
  'verify',
  'diff',
  'search',
  'calendar',
  'home',
  'chat',
  'contract',
  'wallet',
  'upload',
  'fields',
  'mail',
  'phone',
  'seal',
  'text',
  'sparkles',
  'report',
  'users',
  'cloud',
  'pipeline',
  'monitor',
  'alert',
  'backup',
  'target',
  'scan',
  'map',
  'presentation',
  'route',
  'code',
  'eye',
  'rules',
  'compass',
  'graduation',
  'chart',
  'checklist',
  'demo',
  'lab',
  'merge',
  'gauge',
] as const;
export type StoryIcon = (typeof storyIcons)[number];

/**
 * Capture réelle d'un écran, prise sur une instance locale et jetable, avec des données fictives.
 * La même image sert aux deux langues ; seul le texte alternatif est traduit.
 */
export interface StoryShot {
  /** Sous public/, ex. /projects/ytosign/etapes/champs.webp */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** « public » : une vraie page publique (ex. une exécution GitHub Actions), et non une instance de démonstration. */
  source?: 'public';
}

export interface StoryStep {
  icon: StoryIcon;
  title: string;
  text: string;
  shot?: StoryShot;
}

/** Un choix de conception et ce qu'il garantit, tel que documenté dans le dépôt. */
export interface Decision {
  choice: string;
  why: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

/** Lecture rapide d'une réalisation, pour un recruteur ou un client non technique. */
export interface ProjectStory {
  /** Pour qui. */
  audience: string;
  /** La situation sans le produit. */
  before: string;
  /** Ce que le produit change. */
  after: string;
  /** Remplace « Avec <nom> » au-dessus de `after`, quand la réalisation n'est pas un produit qu'on nomme. */
  afterTerm?: string;
  /** Fil rouge : comment la réalisation s'articule avec les autres. */
  context: string;
  steps: StoryStep[];
  decisions: Decision[];
  /** Ce que la réalisation démontre, pour un recruteur. */
  recruiter: string[];
  /** Ce que je peux faire sur le projet d'un client. */
  client: string[];
  /** Appel au contact propre à la réalisation. */
  cta: string;
  glossary: GlossaryEntry[];
}

export interface HomeContent {
  locale: Locale;
  meta: { title: string; description: string };
  nav: {
    missions: string;
    projects: string;
    tests: string;
    expertise: string;
    career: string;
    offers: string;
    contact: string;
    menuLabel: string;
    languageLabel: string;
    skipToContent: string;
  };
  hero: {
    /** La marque et ses domaines, au-dessus du nom : « XYQO » d'abord, l'IA en dernier. */
    brandLine: string;
    name: string;
    title: string;
    /** Suit le titre sur la même ligne : « fondateur de XYQO ». */
    founder: string;
    promise: string;
    /** Repères sous le positionnement, dans l'ordre : l'expert d'abord, l'IA en dernier. */
    traits: { label: string; detail: string }[];
    metrics: Metric[];
    metricsSourceLabel: string;
    ctaJob: string;
    ctaMission: string;
    /** Lien vers la page de réservation (Google Agenda), repris dans les offres et le contact. */
    ctaCall: string;
  };
  /** Missions clients chiffrées, juste sous les logos : la preuve avant la méthode. */
  missions: { title: string; intro: string; items: ClientMission[] };
  /** La méthode, animée juste sous l'en-tête : le même moteur que les schémas d'architecture. */
  method: { title: string; intro: string; labels: FlowLabels; flow: ArchitectureFlow };
  projectsSection: {
    title: string;
    intro: string;
    readCaseStudy: string;
    stackLabel: string;
    audienceLabel: string;
    /** Fil rouge : une chaîne de réalisations reliées ; links[i] relie nodes[i] à nodes[i + 1]. */
    ecosystem: {
      title: string;
      caption: string;
      nodes: { slug: ProjectSlug; tag: string }[];
      links: string[];
      /** Les trois produits filmés ensemble, en production : la démo, puis la visite technique. */
      videos: {
        title: string;
        /** Texte du bouton, ex. « Lire la vidéo ». */
        play: string;
        /** Suit la durée sur le bouton : « 1 min 16 s, voix et sous-titres ». */
        voice: string;
        /** Légende commune sous chaque vidéo. */
        note: string;
        items: EcosystemVideo[];
      };
    };
  };
  testing: {
    title: string;
    intro: string;
    caption: string;
    tableLabel: string;
    columns: { product: string } & TestCoverage;
    /** Début des cases sans test (« Aucun », « Aucune : … »), affichées en retrait. */
    none: string;
    /** Complément lu par les lecteurs d'écran après le nom du produit. */
    qualityLink: string;
    site: {
      name: string;
      coverage: TestCoverage;
      title: string;
      text: string;
      excerpt: CodeExcerpt;
      repoLabel: string;
      ciLabel: string;
    };
  };
  expertise:{ title: string; intro: string; pillars: Group[]; coach: Group };
  career: {
    title: string;
    /** Bandeau de logos qui défile au-dessus du parcours ; le bouton Pause est exigé par WCAG 2.2.2. */
    clients: { title: string; pause: string; play: string };
    entries: TimelineEntry[];
    earlierTitle: string;
    earlier: TimelineEntry[];
    education: Group;
    certifications: Group;
  };
  recommendations: { title: string; intro: string; seeAll: string };
  /** Offres sur mesure : aucun prix ni aucune durée, tout part du cahier des charges ou de la fiche de poste. */
  offers: {
    title: string;
    intro: string;
    /** Ce que je fais pour le produit du client. */
    productTitle: string;
    items: Offer[];
    /** Ce que ses équipes apprennent à faire seules : montée en compétence pour les entreprises et les ESN. */
    teams: { title: string; intro: string; items: Offer[]; proofLabel: string; proof: string; format: string };
    deliverablesLabel: string;
    /** Repère visuel en bas d'une carte qui a sa page (masqué aux lecteurs d'écran : le lien est le titre). */
    more: string;
    terms: string;
    cta: string;
  };
  /** Libellés d'une page d'offre (/<langue>/offers/<slug>). */
  offerPage: {
    back: string;
    audience: string;
    format: string;
    overview: string;
    before: string;
    after: string;
    steps: string;
    step: string;
    deliverables: string;
    tools: string;
    proof: string;
    prerequisites: string;
    /** Durée et tarif, sous « De votre côté » ; sans le recrutement, propre au Lead QA. */
    terms: string;
    /** Légende sous la vidéo : une mise en scène, pas une prise réelle. */
    videoNote: string;
    offerNav: string;
    previous: string;
    next: string;
    ctaTitle: string;
    ctaText: string;
  };
  contact: {
    title: string;
    intro: string;
    job: { title: string; text: string };
    mission: { title: string; text: string; offers: string[] };
    linkedin: string;
    cv: string;
    emailLabel: string;
    /** Bouton vers /whatsapp : le lien WhatsApp lui-même n'est jamais dans la page. */
    whatsapp: string;
  };
  caseStudy: {
    back: string;
    role: string;
    period: string;
    links: string;
    codeOnRequest: string;
    media: string;
    skipToTechnical: string;
    overview: string;
    audience: string;
    before: string;
    /** Suivi du nom du produit : « Avec Ytosign ». */
    after: string;
    context: string;
    howItWorks: string;
    step: string;
    /** Légende des captures d'étape : réelles, mais sur des données fictives. */
    shotNote: string;
    /** Légende des captures d'une vraie page publique (shot.source = « public »). */
    shotNotePublic: string;
    /** Vidéo de l'étude de cas : bouton de lecture, suivi de la durée (« Lire la vidéo, 37 s, sans son »). */
    videoPlay: string;
    videoSilent: string;
    /** Légende sous la vidéo : prises réelles, données fictives. */
    videoNote: string;
    decisions: string;
    demonstrates: string;
    forRecruiter: string;
    forClient: string;
    glossary: string;
    underTheHood: string;
    underTheHoodIntro: string;
    problem: string;
    built: string;
    architecture: string;
    /** Libellés du schéma d'architecture animé. */
    flow: FlowLabels;
    stack: string;
    quality: string;
    terminalCaption: string;
    excerpt: string;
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

/**
 * Schéma d'architecture animé : un objet nommé circule de bloc en bloc et change d'état.
 * La géométrie (content/flow-layouts.ts) est commune aux deux langues ; les textes sont par langue.
 * Il montre des rôles et des flux, jamais de code, de règle métier ni de réglage de sécurité.
 */
export type FlowPoint = readonly [number, number];
export type FlowTone = 'people' | 'app' | 'data' | 'external';

export interface FlowBox {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone: FlowTone;
}

export interface FlowEdge {
  /** Chemin SVG, dans le repère 680 de large. */
  d: string;
  /** Pointe à l'arrivée (par défaut) et, au besoin, au départ. */
  end?: boolean;
  start?: boolean;
  /** En pointillé : un retour ou une boucle, pas le chemin principal. */
  dashed?: boolean;
}

export interface FlowStepLayout {
  /** Le bloc où l'objet arrive. */
  at: string;
  /** Blocs mis en avant en plus de `at`. */
  also?: readonly string[];
  /** Points suivis depuis la position précédente ; le dernier est l'arrêt. Vide : l'objet ne bouge pas. */
  via: readonly FlowPoint[];
  /** Index du nouvel état de l'objet, dans `states`. */
  state?: number;
  /** L'objet signale un échec (rouge). */
  alert?: boolean;
}

export interface FlowScenarioLayout {
  id: string;
  /** Point d'apparition de l'objet, à l'étape 1. */
  birth: FlowPoint;
  steps: readonly FlowStepLayout[];
}

export interface FlowLayout {
  height: number;
  /** Cadre pointillé autour de l'application, avec son libellé. */
  frame?: { x: number; y: number; w: number; h: number; labelX: number; labelY: number };
  boxes: readonly FlowBox[];
  edges: readonly FlowEdge[];
  scenarios: readonly FlowScenarioLayout[];
}

export interface FlowNodeText {
  title: string;
  subtitle: string;
  /** Son rôle, en langage clair. */
  role: string;
  /** Comment il est testé ; chaque chiffre doit figurer dans la fiche du projet. */
  tested: string;
}

export interface FlowStepText {
  /** Nouveau nom de l'objet ; obligatoire à la première étape. */
  token?: string;
  text: string;
  detail: string;
}

export interface FlowScenarioText {
  title: string;
  states: string[];
  steps: FlowStepText[];
}

export interface FlowText {
  /** Lu par les lecteurs d'écran avant le schéma. */
  summary: string;
  frame?: string;
  nodes: Record<string, FlowNodeText>;
  scenarios: FlowScenarioText[];
}

export interface ArchitectureFlow {
  layout: FlowLayout;
  text: FlowText;
}

export interface FlowLabels {
  scenarios: string;
  states: string;
  current: string;
  region: string;
  play: string;
  pause: string;
  previous: string;
  next: string;
  steps: string;
  step: string;
  of: string;
  detail: string;
  block: string;
  receives: string;
  sends: string;
  tested: string;
  from: string;
  to: string;
  none: string;
  /** « : » avec l'espace qui convient à la langue. */
  colon: string;
  note: string;
  textVersion: string;
  blocks: string;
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
  /** Schéma animé qui remplace la rangée `architecture` quand il existe. */
  flow?: ArchitectureFlow;
  architectureNote: string;
  quality: Group[];
  /** Date de mesure propre à cette étude, à la place de la date commune (caseStudy.measuredOn). */
  measuredOn?: string;
  /** Sa ligne dans la matrice des tests de l'accueil ; chaque chiffre doit figurer dans proof ou quality. */
  tests: TestCoverage;
  /** Extrait d'un vrai test, absent pour les produits sans tests automatisés. */
  excerpt?: CodeExcerpt;
  pipeline: { title: string; steps: PipelineStep[] };
  /** Lecture rapide, avant la partie technique de l'étude de cas. */
  story?: ProjectStory;
  terminal?: string[];
  /** Vidéo de présentation, en haut de l'étude de cas. */
  video?: CaseVideo;
  media: Media[];
  nextSteps: string[];
}
