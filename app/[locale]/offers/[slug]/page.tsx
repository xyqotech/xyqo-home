import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getHome, getOffer, isOfferSlug, offerPageSlugs } from '@/content';
import { isLocale, locales } from '@/lib/i18n';
import { localizedAlternates } from '@/lib/seo';
import OfferPageView from '@/components/portfolio/OfferPageView';

type Params = { locale: string; slug: string };

// Seules les offres qui ont leur page dans les deux langues sont générées ; toute autre adresse renvoie une 404.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return locales.flatMap((locale) => offerPageSlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isOfferSlug(slug)) return {};
  const offer = getOffer(locale, slug);
  if (!offer) return {};
  const path = `/offers/${slug}`;
  return {
    title: `${offer.card.title} · Bassirou Diop`,
    description: offer.card.text,
    alternates: localizedAlternates(path, locale),
    openGraph: {
      type: 'website',
      siteName: 'Bassirou Diop · XYQO',
      locale: locale === 'fr' ? 'fr_FR' : 'en_GB',
      url: `/${locale}${path}`,
      title: offer.card.title,
      description: offer.card.text,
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

export default async function OfferPage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isOfferSlug(slug)) notFound();
  const offer = getOffer(locale, slug);
  if (!offer) notFound();
  // Précédente et suivante bouclent sur les offres qui ont une page, dans l'ordre de l'accueil.
  const slugs = offerPageSlugs();
  const index = slugs.indexOf(slug);
  const count = slugs.length;
  const previous = count > 1 ? getOffer(locale, slugs[(index + count - 1) % count] ?? slug) : undefined;
  const next = count > 1 ? getOffer(locale, slugs[(index + 1) % count] ?? slug) : undefined;
  return <OfferPageView locale={locale} home={getHome(locale)} offer={offer} previous={previous} next={next} />;
}
