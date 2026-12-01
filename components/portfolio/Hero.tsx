import type { HomeContent } from '@/content/types';
import { CONTACT_EMAIL } from '@/content/shared';

export default function Hero({ content }: { content: HomeContent }) {
  const { hero } = content;
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-6xl px-4 pb-16 pt-20">
      <p className="font-code text-sm text-console-pass">{hero.terminalLine}</p>
      <h1 id="hero-title" className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
        {hero.name}
      </h1>
      <p className="mt-3 text-lg text-console-muted">{hero.title}</p>
      <p className="mt-8 max-w-3xl text-2xl leading-snug md:text-3xl">{hero.promise}</p>
      {/* L'expert d'abord ; l'orchestration d'IA vient en dernier, avec sa date. */}
      <ul className="mt-6 flex flex-wrap gap-2 text-sm">
        {hero.traits.map((trait) => (
          <li key={trait.label} className="rounded-full border border-console-line bg-console-surface px-3 py-1">
            <span className="font-semibold">{trait.label}</span>
            <span className="text-console-muted"> · {trait.detail}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {hero.metrics.map((metric) => (
          <div key={metric.label} className="rounded-lg border border-console-line bg-console-surface p-4">
            <dt className="text-sm text-console-muted">{metric.label}</dt>
            <dd className="mt-1 text-2xl font-semibold text-console-accent">{metric.value}</dd>
            <dd className="mt-2 text-xs text-console-muted">
              {hero.metricsSourceLabel} {metric.source}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href="#contact-job"
          className="rounded-md bg-console-accent px-5 py-3 font-semibold text-console-accent-ink hover:bg-cyan-300"
        >
          {hero.ctaJob}
        </a>
        <a
          href="#contact-mission"
          className="rounded-md border border-console-blue px-5 py-3 font-semibold hover:border-console-accent"
        >
          {hero.ctaMission}
        </a>
        {/* En attendant un lien de prise de rendez-vous : un e-mail au sujet déjà rempli. */}
        <a
          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(hero.ctaCallSubject)}`}
          className="rounded-md border border-console-line px-5 py-3 font-semibold hover:border-console-accent hover:text-console-accent"
        >
          {hero.ctaCall}
        </a>
      </div>
    </section>
  );
}
