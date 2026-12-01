import type { Locale } from '@/lib/i18n';
import type { HomeContent } from '@/content/types';
import { LINKEDIN_RECOMMENDATIONS_URL, recommendations } from '@/content/shared';
import { formatMonthYear } from '@/lib/format';
import Section from './Section';

export default function RecommendationsSection({ content, locale }: { content: HomeContent; locale: Locale }) {
  const section = content.recommendations;
  // Les recommandations déjà citées dans une mission client ne sont pas répétées ici.
  const inMissions = new Set(content.missions.items.map((mission) => mission.company));
  const others = recommendations.filter((r) => !inMissions.has(r.company));
  return (
    <Section id="recommendations" title={section.title} intro={section.intro}>
      <ul className="grid gap-4 md:grid-cols-2">
        {others.map((r) => (
          <li key={r.name}>
            <figure className="h-full rounded-xl border border-console-line bg-console-surface p-6">
              <blockquote lang={r.lang} className="text-lg leading-relaxed">
                {r.lang === 'fr' ? `« ${r.quote} »` : `“${r.quote}”`}
              </blockquote>
              <figcaption className="mt-4 text-sm text-console-muted">
                <span className="font-semibold text-console-text">{r.name}</span> · {r.headline}, {r.company} ·{' '}
                <time dateTime={r.date}>{formatMonthYear(r.date, locale)}</time>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="mt-6">
        <a href={LINKEDIN_RECOMMENDATIONS_URL} className="font-semibold text-console-accent hover:underline">
          {section.seeAll}
        </a>
      </p>
    </Section>
  );
}
