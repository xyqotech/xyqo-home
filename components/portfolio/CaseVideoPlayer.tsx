'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import type { CaseVideo } from '@/content/types';

/**
 * Vidéo d'une étude de cas, sans lecture automatique (WCAG 2.2.2).
 * La page n'affiche que l'image d'affiche et un bouton : le MP4 n'est demandé qu'au clic.
 */
export default function CaseVideoPlayer({
  video,
  playLabel,
  meta,
  note,
}: {
  video: CaseVideo;
  /** Texte du bouton, ex. « Lire la vidéo ». */
  playLabel: string;
  /** Durée et absence de son, ex. « 37 s, sans son ». */
  meta: string;
  /** Légende : celle de la vidéo si elle en a une, sinon la légende commune (prises réelles, données fictives). */
  note: string;
}) {
  const [started, setStarted] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  const captionId = useId();

  useEffect(() => {
    // Le clic remplace le bouton par le lecteur : le focus le suit, pour le clavier et les lecteurs d'écran.
    if (started) player.current?.focus();
  }, [started]);

  return (
    <figure className="mt-10">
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
            muted
            playsInline
            aria-describedby={captionId}
            className="absolute inset-0 h-full w-full bg-black"
          />
        ) : (
          <button
            type="button"
            onClick={() => setStarted(true)}
            aria-describedby={captionId}
            className="group absolute inset-0 h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-console-accent"
          >
            <Image
              src={video.poster}
              alt=""
              fill
              // Sous l'en-tête, l'affiche est la plus grande image de la page (LCP) : pas de chargement différé.
              preload
              sizes="(min-width: 896px) 864px, 100vw"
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
