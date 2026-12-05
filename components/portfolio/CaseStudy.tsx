import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import type { HomeContent, Project } from '@/content/types';
import StatusBadge from './StatusBadge';
import Pipeline from './Pipeline';
import ArchitectureFlow from './ArchitectureFlow';
import Terminal from './Terminal';
import CodeExcerpt from './CodeExcerpt';
import MediaGallery from './MediaGallery';
import CaseSection from './CaseSection';
import StorySections from './StorySections';
import CaseVideoPlayer from './CaseVideoPlayer';

const listClass = 'list-inside list-disc space-y-2 text-console-muted';

export default function CaseStudy({
  locale,
  labels,
  project,
  previous,
  next,
}: {
  locale: Locale;
  labels: HomeContent['caseStudy'];
  project: Project;
  previous: Project;
  next: Project;
}) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12">
      <Link href={`/${locale}#projects`} className="text-sm text-console-muted hover:text-console-text">
        {labels.back}
      </Link>

      <header className="mt-6">
        <StatusBadge {...project.badge} />
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{project.name}</h1>
        <p className="mt-3 text-xl text-console-muted">{project.pitch}</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-console-muted">{labels.role}</dt>
            <dd className="mt-1">{project.role}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-console-muted">{labels.period}</dt>
            <dd className="mt-1">{project.period}</dd>
          </div>
        </dl>
        <div className="mt-6">
          <h2 className="sr-only">{labels.links}</h2>
          {project.links.length > 0 ? (
            <ul className="flex flex-wrap gap-3">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex rounded-md border border-console-line px-4 py-2 font-semibold hover:border-console-accent hover:text-console-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="mt-3 text-sm text-console-muted">
            {project.repo.visibility === 'private'
              ? `${project.repo.license} · ${labels.codeOnRequest}`
              : project.repo.license}
          </p>
        </div>
        {project.story ? (
          <a
            href="#under-the-hood"
            className="mt-6 inline-flex text-sm text-console-muted underline underline-offset-4 hover:text-console-text"
          >
            {labels.skipToTechnical}
          </a>
        ) : null}
      </header>

      {project.video ? (
        <CaseVideoPlayer
          video={project.video}
          playLabel={labels.videoPlay}
          meta={`${project.video.seconds} s, ${labels.videoSilent}`}
          note={project.video.note ?? labels.videoNote}
        />
      ) : null}

      {project.story ? (
        <StorySections
          locale={locale}
          labels={labels}
          name={project.name}
          story={project.story}
          media={<MediaGallery media={project.media} title={labels.media} />}
        />
      ) : (
        <MediaGallery media={project.media} title={labels.media} />
      )}

      <CaseSection id="problem" title={labels.problem}>
        <p className="leading-relaxed text-console-muted">{project.problem}</p>
      </CaseSection>

      <CaseSection id="built" title={labels.built}>
        <ul className={listClass}>
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="architecture" title={labels.architecture}>
        {project.flow ? (
          <ArchitectureFlow flow={project.flow} labels={labels.flow} />
        ) : (
          <Pipeline steps={project.architecture} />
        )}
        <p className="mt-4 leading-relaxed text-console-muted">{project.architectureNote}</p>
        <h3 className="mt-6 font-semibold">{labels.stack}</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded bg-console-surface px-2 py-1 font-code text-xs text-console-muted">
              {tech}
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="quality" title={labels.quality}>
        <p className="font-code text-xs text-console-muted">{project.measuredOn ?? labels.measuredOn}</p>
        {project.terminal ? <Terminal lines={project.terminal} caption={labels.terminalCaption} /> : null}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {project.quality.map((group) => (
            <div key={group.title} className="rounded-xl border border-console-line bg-console-surface p-5">
              <h3 className="font-semibold text-console-accent">{group.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-console-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {project.excerpt ? (
          <>
            <h3 className="mt-8 font-semibold">{labels.excerpt}</h3>
            <CodeExcerpt excerpt={project.excerpt} />
          </>
        ) : null}
        <h3 className="mt-8 font-semibold">{project.pipeline.title}</h3>
        <Pipeline steps={project.pipeline.steps} />
      </CaseSection>

      <CaseSection id="next-steps" title={labels.nextSteps}>
        <ul className={listClass}>
          {project.nextSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </CaseSection>

      <nav aria-label={labels.projectNav} className="mt-16 grid gap-4 sm:grid-cols-2">
        <Link
          href={`/${locale}/projects/${previous.slug}`}
          className="rounded-xl border border-console-line p-5 hover:border-console-accent"
        >
          <span className="block text-xs text-console-muted">{labels.previous}</span>
          <span className="mt-1 block font-semibold">{previous.name}</span>
        </Link>
        <Link
          href={`/${locale}/projects/${next.slug}`}
          className="rounded-xl border border-console-line p-5 text-right hover:border-console-accent"
        >
          <span className="block text-xs text-console-muted">{labels.next}</span>
          <span className="mt-1 block font-semibold">{next.name}</span>
        </Link>
      </nav>

      <aside className="mt-12 rounded-xl border border-console-accent/40 p-6">
        <h2 className="text-xl font-semibold">{labels.ctaTitle}</h2>
        <p className="mt-2 text-console-muted">{labels.ctaText}</p>
        <a
          href={`/${locale}#contact`}
          className="mt-4 inline-flex rounded-md bg-console-accent px-5 py-3 font-semibold text-console-accent-ink hover:bg-cyan-300"
        >
          {labels.ctaButton}
        </a>
      </aside>
    </article>
  );
}
