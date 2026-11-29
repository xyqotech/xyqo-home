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
              <span
                aria-current="true"
                aria-label={`${locale.toUpperCase()} – ${names[locale]}`}
                className="block rounded bg-console-surface px-2 py-1 text-console-accent"
              >
                {locale.toUpperCase()}
              </span>
            ) : (
              <Link
                href={switchLocalePath(pathname, locale)}
                hrefLang={locale}
                lang={locale}
                aria-label={`${locale.toUpperCase()} – ${names[locale]}`}
                className="block rounded px-2 py-1 text-console-muted hover:text-console-text"
              >
                {locale.toUpperCase()}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
