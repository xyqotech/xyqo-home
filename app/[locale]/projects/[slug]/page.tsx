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

export function generateMetadata({ params }: { params: Params }): Metadata {
  if (!isLocale(params.locale) || !isProjectSlug(params.slug)) return {};
  const project = getProject(params.locale, params.slug);
  const path = `/projects/${params.slug}`;
  return {
    title: `${project.name} · Bassirou Diop`,
    description: project.pitch,
    alternates: localizedAlternates(path, params.locale),
    openGraph: {
      type: 'website',
      siteName: 'Bassirou Diop · XYQO',
      locale: params.locale === 'fr' ? 'fr_FR' : 'en_GB',
      url: `/${params.locale}${path}`,
      title: project.name,
      description: project.pitch,
      images: [
        {
          url: `/${params.locale}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: 'Bassirou Diop — Lead & Coach QA, SDET QA Architect',
        },
      ],
    },
  };
}

export default function ProjectPage({ params }: { params: Params }) {
  if (!isLocale(params.locale) || !isProjectSlug(params.slug)) notFound();
  // Affectations directes (pas de déstructuration) : elles conservent le type affiné Locale / ProjectSlug.
  const locale = params.locale;
  const slug = params.slug;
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
