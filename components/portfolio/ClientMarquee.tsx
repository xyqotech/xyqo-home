'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { ClientLogo } from '@/content/types';

/**
 * Bandeau de logos qui défile en boucle au-dessus du parcours.
 * La boucle est en CSS : deux copies de la liste glissent de la moitié de leur largeur, puis recommencent.
 * - Pause : bouton (WCAG 2.2.2) et survol ;
 * - mouvement réduit : pas de défilement, la liste s'affiche à plat, sans la copie ni le bouton ;
 * - lecteurs d'écran : seule la première liste est lue, la copie est masquée.
 */
export default function ClientMarquee({
  logos,
  labels,
}: {
  logos: ClientLogo[];
  labels: { title: string; pause: string; play: string };
}) {
  const [paused, setPaused] = useState(false);

  const list = (copy: boolean) => (
    <ul
      aria-labelledby={copy ? undefined : 'clients-title'}
      aria-hidden={copy || undefined}
      data-copy={copy || undefined}
      className={`flex shrink-0 items-center gap-x-14 pr-14 ${
        copy ? 'motion-reduce:hidden' : 'motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-8 motion-reduce:pr-0'
      }`}
    >
      {logos.map((logo) => (
        <li key={logo.name} className="shrink-0">
          <Image
            src={logo.src}
            alt={copy ? '' : logo.name}
            width={Math.round(logo.height * logo.ratio)}
            height={logo.height}
            unoptimized
            className="opacity-80 [filter:brightness(0)_invert(1)]"
            style={{ height: logo.height, width: 'auto' }}
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mb-14">
      <div className="flex items-center justify-between gap-4">
        <h3 id="clients-title" className="font-semibold">
          {labels.title}
        </h3>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="rounded-md border border-console-line px-3 py-1 text-sm font-semibold hover:border-console-accent hover:text-console-accent motion-reduce:hidden"
        >
          {paused ? labels.play : labels.pause}
        </button>
      </div>
      <div className="group mt-6 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:[mask-image:none]">
        <div
          data-track
          className={`flex w-max animate-[clients-marquee_45s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none ${
            paused ? '[animation-play-state:paused]' : ''
          }`}
        >
          {list(false)}
          {list(true)}
        </div>
      </div>
    </div>
  );
}
