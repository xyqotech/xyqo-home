'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Play } from 'lucide-react';
import type { CaseVideo } from '@/content/types';

/**
 * Vidéo d'une étude de cas, d'une offre ou du fil rouge de l'accueil, sans lecture automatique (WCAG 2.2.2).
 * La page n'affiche que l'image d'affiche et un bouton : le MP4 n'est demandé qu'au clic.
 */
export default function CaseVideoPlayer({
  video,
  playLabel,
  meta,
  note,
  header,
  withSound = false,
  eager = true,
  sizes = '(min-width: 896px) 864px, 100vw',
  className = 'mt-10',
}: {
  video: CaseVideo;
  /** Texte du bouton, ex. « Lire la vidéo ». */
  playLabel: string;
  /** Durée et son, ex. « 37 s, sans son ». */
  meta: string;
  /** Légende : celle de la vidéo si elle en a une, sinon la légende commune (prises réelles, données fictives). */
  note: string;
  /** Titre placé dans la figure, au-dessus du lecteur. */
  header?: ReactNode;
  /** Vidéo avec voix : la lecture lancée par le clic garde le son. */
  withSound?: boolean;
  /** Affiche chargée d'emblée (en haut d'une étude de cas, c'est l'image LCP) ; sinon, à l'approche du défilement. */
  eager?: boolean;
  /** Largeur affichée de l'affiche, pour next/image. */
  sizes?: string;
  className?: string;
}) {
  const [started, setStarted] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  const captionId = useId();

  useEffect(() => {
    // Le clic remplace le bouton par le lecteur : le focus le suit, pour le clavier et les lecteurs d'écran.
    if (started) player.current?.focus();
  }, [started]);

  const start = () => {
    // Le lecteur est rendu tout de suite, et la lecture part dans le geste de l'utilisateur : Safari n'accepte qu'à
    // cette condition une lecture avec le son. Si le navigateur refuse quand même, les commandes restent là.
    flushSync(() => setStarted(true));
    player.current?.play().catch(() => {});
  };

  return (
    <figure className={className}>
      {header}
      <div className="relative aspect-video overflow-hidden rounded-xl border border-console-line bg-console-surface">
        {started ? (
          <video
            ref={player}
            src={video.src}
            poster={video.poster}
            width={video.width}
            height={video.height}
            controls
            autoPlay
            muted={!withSound}
            playsInline
            aria-describedby={captionId}
            className="absolute inset-0 h-full w-full bg-black"
          />
        ) : (
          <button
            type="button"
            onClick={start}
            aria-describedby={captionId}
            className="group absolute inset-0 h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-console-accent"
          >
            <Image
              src={video.poster}
              alt=""
              fill
              // Sous l'en-tête d'une étude de cas, l'affiche est la plus grande image de la page (LCP) : pas de chargement
              // différé. Plus bas dans la page, elle attend l'approche du défilement.
              preload={eager}
              sizes={sizes}
              className="object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-console-accent px-4 py-2 text-sm font-semibold text-console-accent-ink shadow-lg transition-transform group-hover:scale-105 sm:gap-3 sm:px-5 sm:py-3 sm:text-base">
                <Play aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" />
                <span>
                  {playLabel}
                  <span className="font-normal"> · {meta}</span>
                </span>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption id={captionId} className="mt-3 text-sm leading-relaxed text-console-muted">
        {video.description} {note}
      </figcaption>
    </figure>
  );
}
