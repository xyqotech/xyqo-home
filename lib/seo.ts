import type { Metadata } from 'next';
import { locales, type Locale } from './i18n';

/** Canonical + hreflang pour une page présente dans les deux langues. `pathAfterLocale` : '' ou '/projects/qa360'. */
export function localizedAlternates(pathAfterLocale: string, locale: Locale): NonNullable<Metadata['alternates']> {
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, `/${l}${pathAfterLocale}`]));
  languages['x-default'] = `/fr${pathAfterLocale}`;
  return { canonical: `/${locale}${pathAfterLocale}`, languages };
}
