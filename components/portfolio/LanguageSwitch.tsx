'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, switchLocalePath, type Locale } from '@/lib/i18n';

const names: Record<Locale, string> = { fr: 'Français', en: 'English' };

export default function LanguageSwitch({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname() ?? `/${current}`;
  return (
    <nav aria-label={label}>
      <ul className="flex gap-1 font-code text-xs">
        {locales.map((locale) => (
          <li key={locale}>
            {locale === current ? (
              <span aria-current="true" className="block rounded bg-console-surface px-2 py-1 text-console-accent">
                {locale.toUpperCase()}
                <span className="sr-only" lang={locale}>
                  {' '}
                  {names[locale]}
                </span>
              </span>
            ) : (
              // Le nom accessible (« EN English ») contient le texte visible : règle axe label-content-name-mismatch.
              <Link
                href={switchLocalePath(pathname, locale)}
                hrefLang={locale}
                lang={locale}
                className="block rounded px-2 py-1 text-console-muted hover:text-console-text"
              >
                {locale.toUpperCase()}
                <span className="sr-only"> {names[locale]}</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
