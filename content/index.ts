import type { Locale } from '../lib/i18n';
import type { HomeContent } from './types';
import { homeFr } from './home.fr';
import { homeEn } from './home.en';

const home: Record<Locale, HomeContent> = { fr: homeFr, en: homeEn };

export function getHome(locale: Locale): HomeContent {
  return home[locale];
}
