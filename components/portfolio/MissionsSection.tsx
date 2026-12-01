import type { Locale } from '@/lib/i18n';
import type { HomeContent } from '@/content/types';
import { recommendations } from '@/content/shared';
import { formatMonthYear } from '@/lib/format';
import Section from './Section';

/** Missions clients : ce que j'ai fait, le résultat chiffré, et la recommandation de l'entreprise quand elle existe. */
export default function MissionsSection({ content, locale }: { content: HomeContent; locale: Locale }) {
  const { missions } = content;
  return (
    <Section id="missions" title={missions.title} intro={missions.intro}>
      <ul className="grid gap-6 md:grid-cols-2">
        {missions.items.map((mission) => {
          const quote = recommendations.find((r) => r.company === mission.company);
          return (
            <li key={mission.company}>
              <article className="flex h-full flex-col rounded-xl border border-console-line bg-console-surface p-6">
                <h3 className="text-xl font-semibold">{mission.company}</h3>
                <p className="mt-1 font-code text-xs text-console-muted">
                  {mission.role} · {mission.period}
                </p>
                <p className="mt-3 text-console-muted">{mission.text}</p>
                <p className="mt-4">
                  <span className="text-3xl font-semibold text-console-accent">{mission.result}</span>{' '}
                  <span className="text-console-muted">{mission.resultDetail}</span>
                </p>
                {quote ? (
                  <figure className="mt-5 border-t border-console-line pt-4">
                    <blockquote lang={quote.lang} className="leading-relaxed">
                      {quote.lang === 'fr' ? `« ${quote.quote} »` : `“${quote.quote}”`}
                    </blockquote>
                    <figcaption className="mt-2 text-sm text-console-muted">
                      <span className="font-semibold text-console-text">{quote.name}</span> · {quote.headline} ·{' '}
                      <time dateTime={quote.date}>{formatMonthYear(quote.date, locale)}</time>
                    </figcaption>
                  </figure>
                ) : null}
              </article>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
