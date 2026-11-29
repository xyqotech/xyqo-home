import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { isLocale, locales } from '@/lib/i18n';
import { getHome } from '@/content';
import { SITE_URL } from '@/content/shared';
import { localizedAlternates } from '@/lib/seo';
import SiteHeader from '@/components/portfolio/SiteHeader';
import SiteFooter from '@/components/portfolio/SiteFooter';

const sans = Inter({ subsets: ['latin'], display: 'swap' });
const code = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-code' });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type LocaleParams = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const home = getHome(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: home.meta.title,
    description: home.meta.description,
    alternates: localizedAlternates('', locale),
    openGraph: {
      type: 'website',
      siteName: 'Bassirou Diop · XYQO',
      locale: locale === 'fr' ? 'fr_FR' : 'en_GB',
      url: `/${locale}`,
      title: home.meta.title,
      description: home.meta.description,
    },
    icons: { icon: '/favicon.ico' },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: LocaleParams }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const home = getHome(locale);
  return (
    <html lang={locale} className={code.variable}>
      <body className={`${sans.className} min-h-screen bg-console-bg text-console-text antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded focus:bg-console-accent focus:px-4 focus:py-2 focus:text-console-accent-ink"
        >
          {home.nav.skipToContent}
        </a>
        <SiteHeader locale={locale} content={home} />
        <main id="main">{children}</main>
        <SiteFooter content={home} />
      </body>
    </html>
  );
}
