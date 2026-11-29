import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getHome, getProject, isProjectSlug } from '@/content';
import { projectSlugs } from '@/content/types';
import { isLocale, locales } from '@/lib/i18n';
import { localizedAlternates } from '@/lib/seo';
import CaseStudy from '@/components/portfolio/CaseStudy';

type Params = { locale: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return locales.flatMap((locale) => projectSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectSlug(slug)) return {};
  const project = getProject(locale, slug);
  const path = `/projects/${slug}`;
  return {
    title: `${project.name} · Bassirou Diop`,
    description: project.pitch,
    alternates: localizedAlternates(path, locale),
    openGraph: {
      type: 'website',
      siteName: 'Bassirou Diop · XYQO',
      locale: locale === 'fr' ? 'fr_FR' : 'en_GB',
      url: `/${locale}${path}`,
      title: project.name,
      description: project.pitch,
      images: [
        {
          url: `/${locale}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: 'Bassirou Diop — Lead & Coach QA, SDET QA Architect',
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  // Des constantes locales : la garde ci-dessous affine leur type en Locale / ProjectSlug.
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectSlug(slug)) notFound();
  const index = projectSlugs.indexOf(slug);
  const count = projectSlugs.length;
  const previousSlug = projectSlugs[(index + count - 1) % count] ?? slug;
  const nextSlug = projectSlugs[(index + 1) % count] ?? slug;
  return (
    <CaseStudy
      locale={locale}
      labels={getHome(locale).caseStudy}
      project={getProject(locale, slug)}
      previous={getProject(locale, previousSlug)}
      next={getProject(locale, nextSlug)}
    />
  );
}
