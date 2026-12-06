import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { formatDuration } from '@/lib/format';
import type { HomeContent, Project } from '@/content/types';
import CaseVideoPlayer from './CaseVideoPlayer';

/**
 * Fil rouge entre réalisations, lisible dans l'ordre du DOM : « A, lien, B, lien, C ».
 * Dessous, la preuve filmée : les trois produits tournés ensemble en production, la démo puis la visite technique.
 */
export default function Ecosystem({
  content,
  projects,
  locale,
}: {
  content: HomeContent['projectsSection']['ecosystem'];
  projects: Project[];
  locale: Locale;
}) {
  const name = (slug: string) => projects.find((project) => project.slug === slug)?.name ?? slug;
  const { videos } = content;
  return (
    <div className="mt-10 rounded-xl border border-console-line bg-console-surface p-6">
      <figure aria-labelledby="ecosystem-title">
        <h3 id="ecosystem-title" className="text-lg font-semibold">
          {content.title}
        </h3>
        <ol className="mt-5 flex flex-col gap-2 md:flex-row md:items-center">
          {content.nodes.map((node, index) => (
            // Base = largeur du connecteur (9 rem + 0,5 rem d'écart) : l'espace restant se partage à parts égales entre les nœuds.
            <li
              key={node.slug}
              className={`flex flex-col gap-2 md:grow md:flex-row md:items-center ${
                index < content.links.length ? 'md:basis-[9.5rem]' : 'md:basis-0'
              }`}
            >
              <Link
                href={`/${locale}/projects/${node.slug}`}
                className="flex-1 rounded-lg border border-console-line bg-console-bg px-4 py-3 text-center hover:border-console-accent"
              >
                <span className="block font-semibold">{name(node.slug)}</span>
                <span className="block text-xs text-console-muted">{node.tag}</span>
              </Link>
              {index < content.links.length ? (
                <span className="flex items-center justify-center gap-2 text-center text-sm text-console-accent md:w-36 md:shrink-0 md:flex-col md:gap-0">
                  <span>{content.links[index]}</span>
                  <span aria-hidden="true" className="md:hidden">
                    ↓
                  </span>
                  <span aria-hidden="true" className="hidden md:inline">
                    →
                  </span>
                </span>
              ) : null}
            </li>
          ))}
        </ol>
        <figcaption className="mt-4 text-sm text-console-muted">{content.caption}</figcaption>
      </figure>

      <section aria-labelledby="ecosystem-videos-title" className="mt-8 border-t border-console-line pt-6">
        <h4 id="ecosystem-videos-title" className="text-base font-semibold">
          {videos.title}
        </h4>
        <div className="mt-5 grid gap-8 md:grid-cols-2 md:gap-6">
          {videos.items.map(({ title, video }) => (
            <CaseVideoPlayer
              key={video.src}
              video={video}
              header={<h5 className="mb-3 text-sm font-semibold">{title}</h5>}
              playLabel={videos.play}
              meta={`${formatDuration(video.seconds)}, ${videos.voice}`}
              note={videos.note}
              withSound
              // Plus bas que la ligne de flottaison : l'image LCP de l'accueil reste celle du haut de page.
              eager={false}
              sizes="(min-width: 1152px) 524px, (min-width: 768px) 46vw, 100vw"
              className=""
            />
          ))}
        </div>
      </section>
    </div>
  );
}
