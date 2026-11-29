import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/shared';
import { projectSlugs } from '@/content/types';
import { locales } from '@/lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...projectSlugs.map((slug) => `/projects/${slug}`)];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: new Date('2026-11-29'),
    })),
  );
}
