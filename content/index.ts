import type { Locale } from '../lib/i18n';
import type { HomeContent, Offer, OfferPage, OfferSlug, Project, ProjectSlug } from './types';
import { offerSlugs, projectSlugs } from './types';
import { homeFr } from './home.fr';
import { homeEn } from './home.en';
import { projectsFr } from './projects.fr';
import { projectsEn } from './projects.en';
import { offersFr } from './offers.fr';
import { offersEn } from './offers.en';

const home: Record<Locale, HomeContent> = { fr: homeFr, en: homeEn };
const projects: Record<Locale, Record<ProjectSlug, Project>> = { fr: projectsFr, en: projectsEn };
const offerPages: Record<Locale, Partial<Record<OfferSlug, OfferPage>>> = { fr: offersFr, en: offersEn };

export function getHome(locale: Locale): HomeContent {
  return home[locale];
}

export function getProject(locale: Locale, slug: ProjectSlug): Project {
  return projects[locale][slug];
}

export function getProjects(locale: Locale): Project[] {
  return projectSlugs.map((slug) => projects[locale][slug]);
}

export function isProjectSlug(value: string): value is ProjectSlug {
  return (projectSlugs as readonly string[]).includes(value);
}

export function isOfferSlug(value: string): value is OfferSlug {
  return (offerSlugs as readonly string[]).includes(value);
}

/** Une offre : sa carte de l'accueil, sa page, et sa famille (pour le produit, ou pour les équipes). */
export interface OfferEntry {
  slug: OfferSlug;
  family: 'product' | 'teams';
  card: Offer;
  page: OfferPage;
}

/** Les offres qui ont une page dans les deux langues, dans l'ordre de l'accueil. */
export function offerPageSlugs(): OfferSlug[] {
  return offerSlugs.filter((slug) => offerPages.fr[slug] && offerPages.en[slug]);
}

export function getOffer(locale: Locale, slug: OfferSlug): OfferEntry | undefined {
  const page = offerPages[locale][slug];
  if (!page) return undefined;
  const { offers } = home[locale];
  const product = offers.items.find((offer) => offer.slug === slug);
  const card = product ?? offers.teams.items.find((offer) => offer.slug === slug);
  if (!card) return undefined;
  return { slug, family: product ? 'product' : 'teams', card, page };
}
