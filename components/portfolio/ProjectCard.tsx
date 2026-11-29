import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import type { Project } from '@/content/types';
import StatusBadge from './StatusBadge';

export default function ProjectCard({
  project,
  locale,
  readLabel,
  stackLabel,
  audienceLabel,
}: {
  project: Project;
  locale: Locale;
  readLabel: string;
  stackLabel: string;
  audienceLabel: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-console-line bg-console-surface p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-xl font-semibold">{project.name}</h3>
        <StatusBadge {...project.badge} />
      </div>
      <p className="mt-3 text-console-muted">{project.pitch}</p>
      {project.story ? (
        <p className="mt-3 text-sm">
          <span className="font-semibold text-console-accent">{audienceLabel}</span> {project.story.audience}
        </p>
      ) : null}
      <p className="mt-4 border-l-2 border-console-accent pl-3 text-sm">{project.proof}</p>
      <ul aria-label={stackLabel} className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li key={tech} className="rounded bg-console-bg px-2 py-1 font-code text-xs text-console-muted">
            {tech}
          </li>
        ))}
      </ul>
      <Link
        href={`/${locale}/projects/${project.slug}`}
        className="mt-auto inline-flex pt-6 font-semibold text-console-accent hover:underline"
      >
        {readLabel}
        <span className="sr-only"> : {project.name}</span>
        <span aria-hidden="true">&nbsp;→</span>
      </Link>
    </article>
  );
}
