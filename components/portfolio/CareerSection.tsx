import type { Group, HomeContent } from '@/content/types';
import { clientLogos } from '@/content/shared';
import ClientMarquee from './ClientMarquee';
import Section from './Section';

function GroupBlock({ group }: { group: Group }) {
  return (
    <div className="rounded-xl border border-console-line bg-console-surface p-6">
      <h3 className="font-semibold">{group.title}</h3>
      <ul className="mt-3 space-y-1.5 text-console-muted">
        {group.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function CareerSection({ content }: { content: HomeContent }) {
  const { career } = content;
  return (
    <Section id="career" title={career.title}>
      <ClientMarquee logos={clientLogos} labels={career.clients} />
      <ol className="relative ml-1.5 border-l border-console-line">
        {career.entries.map((entry) => (
          <li key={`${entry.period}-${entry.org}`} className="pb-10 pl-6">
            <span aria-hidden="true" className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-console-accent" />
            <p className="font-code text-xs text-console-muted">{entry.period}</p>
            <h3 className="mt-1 font-semibold">
              {entry.role} · <span className="text-console-accent">{entry.org}</span>
            </h3>
            <p className="mt-2 max-w-3xl text-console-muted">{entry.summary}</p>
          </li>
        ))}
      </ol>
      <details className="rounded-xl border border-console-line bg-console-surface p-6">
        <summary className="cursor-pointer font-semibold">{career.earlierTitle}</summary>
        <ul className="mt-4 space-y-3">
          {career.earlier.map((entry) => (
            <li key={`${entry.period}-${entry.org}`} className="text-console-muted">
              <span className="font-code text-xs">{entry.period}</span> ·{' '}
              <span className="text-console-text">
                {entry.role}, {entry.org}
              </span>{' '}
              — {entry.summary}
            </li>
          ))}
        </ul>
      </details>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <GroupBlock group={career.education} />
        <GroupBlock group={career.certifications} />
      </div>
    </Section>
  );
}
