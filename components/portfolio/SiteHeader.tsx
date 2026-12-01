import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import type { HomeContent } from '@/content/types';
import LanguageSwitch from './LanguageSwitch';

export default function SiteHeader({ locale, content }: { locale: Locale; content: HomeContent }) {
  const { nav } = content;
  const links = [
    // Même ordre que la page : la preuve et les offres d'abord.
    { href: `/${locale}#missions`, label: nav.missions },
    { href: `/${locale}#offers`, label: nav.offers },
    { href: `/${locale}#projects`, label: nav.projects },
    { href: `/${locale}#tests`, label: nav.tests },
    { href: `/${locale}#expertise`, label: nav.expertise },
    { href: `/${locale}#career`, label: nav.career },
    { href: `/${locale}#contact`, label: nav.contact },
  ];
  return (
    <header className="sticky top-0 z-20 border-b border-console-line bg-console-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
        <Link href={`/${locale}`} className="flex items-center gap-2 font-semibold">
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded-sm bg-console-accent" />
          Bassirou Diop <span className="text-console-muted">· XYQO</span>
        </Link>
        <nav aria-label={nav.menuLabel} className="order-last w-full md:order-none md:w-auto">
          <ul className="flex gap-5 overflow-x-auto text-sm text-console-muted md:gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="whitespace-nowrap hover:text-console-text">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitch current={locale} label={nav.languageLabel} />
      </div>
    </header>
  );
}
