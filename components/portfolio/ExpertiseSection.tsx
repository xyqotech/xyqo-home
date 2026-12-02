import type { HomeContent } from '@/content/types';
import Section from './Section';

export default function ExpertiseSection({ content }: { content: HomeContent }) {
  const { expertise } = content;
  return (
    <Section id="expertise" title={expertise.title} intro={expertise.intro}>
      <ul className="grid gap-4 md:grid-cols-2">
        {expertise.pillars.map((pillar, index) => {
          // Nombre impair de piliers : le dernier prend toute la largeur au lieu de rester seul sur sa ligne.
          const wide = index === expertise.pillars.length - 1 && expertise.pillars.length % 2 === 1;
          return (
            <li
              key={pillar.title}
              className={`rounded-xl border border-console-line bg-console-surface p-6${wide ? ' md:col-span-2' : ''}`}
            >
              <h3 className="font-semibold text-console-accent">{pillar.title}</h3>
              <ul className="mt-3 space-y-1.5 text-console-muted">
                {pillar.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 rounded-xl border border-console-accent/40 p-6">
        <h3 className="font-semibold">{expertise.coach.title}</h3>
        <ul className="mt-3 space-y-1.5 text-console-muted">
          {expertise.coach.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
