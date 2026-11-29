import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import type { HomeContent } from '@/content/types';
import LanguageSwitch from './LanguageSwitch';

export default function SiteHeader({ locale, content }: { locale: Locale; content: HomeContent }) {
  const { nav } = content;
  const links = [
    { href: `/${locale}#projects`, label: nav.projects },
    { href: `/${locale}#expertise`, label: nav.expertise },
    { href: `/${locale}#career`, label: nav.career },
    { href: `/${locale}#contact`, label: nav.contact },
  ];
  return (
    <header className="sticky top-0 z-20 border-b border-console-line bg-console-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href={`/${locale}`} className="flex items-center gap-2 font-semibold">
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded-sm bg-console-accent" />
          Bassirou Diop <span className="text-console-muted">· XYQO</span>
        </Link>
        <nav aria-label={nav.menuLabel} className="hidden md:block">
          <ul className="flex gap-6 text-sm text-console-muted">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-console-text">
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
