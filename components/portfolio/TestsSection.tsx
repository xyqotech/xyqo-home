import Link from 'next/link';
import type { HomeContent, Project, TestCoverage } from '@/content/types';
import { SITE_CI_URL, SITE_TESTS_URL } from '@/content/shared';
import type { Locale } from '@/lib/i18n';
import Section from './Section';
import CodeExcerpt from './CodeExcerpt';

const columns = ['unit', 'e2e', 'focus', 'ci'] as const;

export default function TestsSection({
  content,
  projects,
  locale,
}: {
  content: HomeContent;
  projects: Project[];
  locale: Locale;
}) {
  const t = content.testing;
  const rows: { key: string; name: string; href: string; coverage: TestCoverage }[] = [
    ...projects.map((project) => ({
      key: project.slug,
      name: project.name,
      href: `/${locale}/projects/${project.slug}#quality`,
      coverage: project.tests,
    })),
    { key: 'site', name: t.site.name, href: '#tests-site', coverage: t.site.coverage },
  ];

  return (
    <Section id="tests" title={t.title} intro={t.intro}>
      {/* Sur mobile, la matrice défile horizontalement : la zone doit être atteignable au clavier. */}
      <div
        role="region"
        aria-label={t.tableLabel}
        tabIndex={0}
        className="overflow-x-auto rounded-xl border border-console-line"
      >
        <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
          <caption className="px-4 py-3 text-left font-code text-xs text-console-muted">{t.caption}</caption>
          <thead className="bg-console-surface">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                {t.columns.product}
              </th>
              {columns.map((key) => (
                <th key={key} scope="col" className="px-4 py-3 font-semibold">
                  {t.columns[key]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="border-t border-console-line align-top">
                <th scope="row" className="px-4 py-3 font-semibold">
                  <Link href={row.href} className="text-console-accent hover:underline">
                    {row.name}
                    <span className="sr-only">{t.qualityLink}</span>
                  </Link>
                </th>
                {columns.map((key) => (
                  <td
                    key={key}
                    className={`px-4 py-3 ${row.coverage[key].startsWith(t.none) ? 'text-console-muted' : ''}`}
                  >
                    {row.coverage[key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        id="tests-site"
        className="mt-10 scroll-mt-28 rounded-xl border border-console-line bg-console-surface p-6 md:scroll-mt-20"
      >
        <h3 className="text-xl font-semibold">{t.site.title}</h3>
        <p className="mt-2 max-w-3xl text-console-muted">{t.site.text}</p>
        <CodeExcerpt excerpt={t.site.excerpt} />
        <ul className="mt-6 flex flex-wrap gap-3">
          {[
            { href: SITE_TESTS_URL, label: t.site.repoLabel },
            { href: SITE_CI_URL, label: t.site.ciLabel },
          ].map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex rounded-md border border-console-line px-4 py-2 font-semibold hover:border-console-accent hover:text-console-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
