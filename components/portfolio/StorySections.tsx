import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Locale } from '@/lib/i18n';
import type { HomeContent, ProjectStory, StoryShot } from '@/content/types';
import CaseSection from './CaseSection';
import StoryIcon from './StoryIcon';

/** La capture d'une étape, sous son texte ; un clic l'ouvre en taille réelle. */
function StepShot({ shot, labels }: { shot: StoryShot; labels: HomeContent['caseStudy'] }) {
  const note = shot.source === 'public' ? labels.shotNotePublic : labels.shotNote;
  // Une capture de téléphone (bien plus haute que large) garde la largeur d'un téléphone.
  const portrait = shot.height > shot.width * 1.6;
  return (
    <figure className={portrait ? 'mt-4 max-w-[15rem]' : 'mt-4'}>
      <a
        href={shot.src}
        className="block overflow-hidden rounded-lg border border-console-line transition-colors hover:border-console-accent"
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={portrait ? '240px' : '(min-width: 896px) 780px, 100vw'}
          className="h-auto w-full"
        />
      </a>
      <figcaption className="mt-2 text-xs text-console-muted">{note}</figcaption>
    </figure>
  );
}

/** Lecture rapide d'une réalisation : en bref, étapes, choix, ce que ça démontre, lexique. */
export default function StorySections({
  locale,
  labels,
  name,
  story,
  media,
}: {
  locale: Locale;
  labels: HomeContent['caseStudy'];
  name: string;
  story: ProjectStory;
  /** Captures réelles, affichées juste après les étapes qu'elles illustrent. */
  media: ReactNode;
}) {
  const overview = [
    { term: labels.audience, text: story.audience },
    { term: labels.before, text: story.before },
    { term: `${labels.after} ${name}`, text: story.after },
  ];
  return (
    <>
      <CaseSection id="overview" title={labels.overview}>
        <dl className="grid gap-4 md:grid-cols-3">
          {overview.map((item) => (
            <div key={item.term} className="rounded-xl border border-console-line bg-console-surface p-5">
              <dt className="text-xs font-semibold uppercase tracking-wide text-console-accent">{item.term}</dt>
              <dd className="mt-2 leading-relaxed text-console-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 border-l-2 border-console-accent pl-3 leading-relaxed">
          <strong className="font-semibold">{labels.context}</strong> {story.context}
        </p>
      </CaseSection>

      <CaseSection id="how-it-works" title={labels.howItWorks}>
        <ol className="ml-5 space-y-8 border-l border-console-line pl-8">
          {story.steps.map((step, index) => (
            <li key={step.title} className="relative">
              <span className="absolute -left-[3.25rem] top-0 flex h-10 w-10 items-center justify-center rounded-full border border-console-accent/60 bg-console-bg text-console-accent">
                <StoryIcon name={step.icon} className="h-5 w-5" />
              </span>
              <p aria-hidden="true" className="font-code text-xs text-console-accent">
                {labels.step} {index + 1}
              </p>
              <h3 className="mt-1 font-semibold">{step.title}</h3>
              <p className="mt-1 leading-relaxed text-console-muted">{step.text}</p>
              {step.shot && <StepShot shot={step.shot} labels={labels} />}
            </li>
          ))}
        </ol>
        {media}
      </CaseSection>

      <CaseSection id="decisions" title={labels.decisions}>
        <ul className="space-y-4">
          {story.decisions.map((decision) => (
            <li
              key={decision.choice}
              className="rounded-xl border border-console-line p-5 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-6"
            >
              <p className="font-semibold">{decision.choice}</p>
              <p className="mt-2 leading-relaxed text-console-muted md:mt-0">
                <span aria-hidden="true" className="text-console-accent">
                  →{' '}
                </span>
                {decision.why}
              </p>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="demonstrates" title={labels.demonstrates}>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { title: labels.forRecruiter, items: story.recruiter },
            { title: labels.forClient, items: story.client },
          ].map((group) => (
            <div key={group.title} className="rounded-xl border border-console-line bg-console-surface p-5">
              <h3 className="font-semibold text-console-accent">{group.title}</h3>
              <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-relaxed text-console-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <p className="text-lg">{story.cta}</p>
          <Link
            href={`/${locale}#contact`}
            className="inline-flex rounded-md bg-console-accent px-5 py-3 font-semibold text-console-accent-ink hover:bg-cyan-300"
          >
            {labels.ctaButton}
          </Link>
        </div>
      </CaseSection>

      <CaseSection id="glossary" title={labels.glossary}>
        <dl className="grid gap-4 sm:grid-cols-2">
          {story.glossary.map((entry) => (
            <div key={entry.term} className="rounded-xl border border-console-line p-4">
              <dt className="font-code text-sm text-console-accent">{entry.term}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-console-muted">{entry.definition}</dd>
            </div>
          ))}
        </dl>
      </CaseSection>

      <div id="under-the-hood" className="mt-20 scroll-mt-28 border-t border-console-line pt-10 md:scroll-mt-20">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-console-accent">{labels.underTheHood}</h2>
        <p className="mt-2 text-console-muted">{labels.underTheHoodIntro}</p>
      </div>
    </>
  );
}
