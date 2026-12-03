import Image from 'next/image';
import type { HomeContent, StoryShot, StoryStep } from '@/content/types';
import StoryIcon from './StoryIcon';

type Labels = Pick<HomeContent['caseStudy'], 'step' | 'shotNote' | 'shotNotePublic'>;

/** La capture d'une étape, sous son texte ; un clic l'ouvre en taille réelle. */
function StepShot({ shot, labels }: { shot: StoryShot; labels: Labels }) {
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

/** Frise d'étapes à pictogrammes : « Comment ça marche » d'une réalisation, « Le déroulé » d'une offre. */
export default function StepList({ steps, labels }: { steps: StoryStep[]; labels: Labels }) {
  return (
    <ol className="ml-5 space-y-8 border-l border-console-line pl-8">
      {steps.map((step, index) => (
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
  );
}
