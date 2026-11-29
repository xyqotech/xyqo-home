import type { Locale } from '../lib/i18n';

export const projectSlugs = ['qa360', 'senbimo', 'ytosign', 'kalmqa-lab', 'contract-reader'] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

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

export interface Media {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Lien optionnel (ex. la vidéo hébergée sur senbimo.com). */
  href?: string;
}

export interface HomeContent {
  locale: Locale;
  meta: { title: string; description: string };
  nav: {
    projects: string;
    expertise: string;
    career: string;
    contact: string;
    menuLabel: string;
    languageLabel: string;
    skipToContent: string;
  };
  hero: {
    name: string;
    title: string;
    promise: string;
    terminalLine: string;
    metrics: Metric[];
    metricsSourceLabel: string;
    ctaJob: string;
    ctaMission: string;
  };
  projectsSection: { title: string; intro: string; readCaseStudy: string; stackLabel: string };
  expertise: { title: string; intro: string; pillars: Group[]; coach: Group };
  career: {
    title: string;
    entries: TimelineEntry[];
    earlierTitle: string;
    earlier: TimelineEntry[];
    education: Group;
    certifications: Group;
  };
  recommendations: { title: string; intro: string; seeAll: string };
  contact: {
    title: string;
    intro: string;
    job: { title: string; text: string };
    mission: { title: string; text: string; offers: string[] };
    linkedin: string;
    cv: string;
    emailLabel: string;
  };
  caseStudy: {
    back: string;
    role: string;
    period: string;
    links: string;
    codeOnRequest: string;
    media: string;
    problem: string;
    built: string;
    architecture: string;
    stack: string;
    quality: string;
    terminalCaption: string;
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
  architectureNote: string;
  quality: Group[];
  pipeline: { title: string; steps: PipelineStep[] };
  terminal?: string[];
  media: Media[];
  nextSteps: string[];
}
