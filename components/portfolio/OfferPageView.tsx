import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import type { HomeContent } from '@/content/types';
import type { OfferEntry } from '@/content';
import { BOOKING_URL } from '@/content/shared';
import { WHATSAPP_PATH, whatsappTarget } from '@/lib/whatsapp';
import StatusBadge from './StatusBadge';
import CaseSection from './CaseSection';
import CaseVideoPlayer from './CaseVideoPlayer';
import StepList from './StepList';

const buttonClass =
  'inline-flex rounded-md border border-console-line px-4 py-2 font-semibold hover:border-console-accent hover:text-console-accent';
const primaryClass =
  'inline-flex rounded-md bg-console-accent px-5 py-3 font-semibold text-console-accent-ink hover:bg-cyan-300';

/** Les trois façons de prendre contact, comme dans la section des offres de l'accueil. */
function ContactLinks({ locale, home, primary }: { locale: Locale; home: HomeContent; primary?: boolean }) {
  const whatsapp = whatsappTarget(process.env.WHATSAPP_URL);
  return (
    <ul className="flex flex-wrap items-center gap-3">
      <li>
        <Link href={`/${locale}#contact-mission`} className={primary ? primaryClass : buttonClass}>
          {home.offers.cta}
        </Link>
      </li>
      <li>
        <a href={BOOKING_URL} className={buttonClass}>
          {home.hero.ctaCall}
        </a>
      </li>
      {whatsapp ? (
        <li>
          <a href={WHATSAPP_PATH} rel="nofollow" className={buttonClass}>
            {home.contact.whatsapp}
          </a>
        </li>
      ) : null}
    </ul>
  );
}

/**
 * Page d'une offre : le gabarit des études de cas (en-tête, vidéo, en bref, étapes), sans la partie technique.
 * À la place : les livrables, ce qui est déjà fait, ce qu'il faut côté client, et la prise de contact.
 */
export default function OfferPageView({
  locale,
  home,
  offer,
  previous,
  next,
}: {
  locale: Locale;
  home: HomeContent;
  offer: OfferEntry;
  /** Absents quand une seule offre a sa page. */
  previous?: OfferEntry;
  next?: OfferEntry;
}) {
  const labels = home.offerPage;
  const { card, page } = offer;
  const family = offer.family === 'product' ? home.offers.productTitle : home.offers.teams.title;
  const overview = [
    { term: labels.audience, text: page.audience },
    { term: labels.before, text: page.before },
    { term: labels.after, text: page.after },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-12">
      <Link href={`/${locale}#offers`} className="text-sm text-console-muted hover:text-console-text">
        {labels.back}
      </Link>

      <header className="mt-6">
        <StatusBadge label={family} tone="info" />
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{card.title}</h1>
        <p className="mt-3 text-xl text-console-muted">{card.text}</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-console-muted">{labels.audience}</dt>
            <dd className="mt-1">{page.audience}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-console-muted">{labels.format}</dt>
            <dd className="mt-1">{page.format}</dd>
          </div>
        </dl>
        <div className="mt-6">
          <ContactLinks locale={locale} home={home} />
        </div>
      </header>

      {page.video ? (
        <CaseVideoPlayer
          video={page.video}
          playLabel={home.caseStudy.videoPlay}
          meta={`${page.video.seconds} s, ${home.caseStudy.videoSilent}`}
          note={page.video.note ?? labels.videoNote}
        />
      ) : null}

      <CaseSection id="overview" title={labels.overview}>
        <dl className="grid gap-4 md:grid-cols-3">
          {overview.map((item) => (
            <div key={item.term} className="rounded-xl border border-console-line bg-console-surface p-5">
              <dt className="text-xs font-semibold uppercase tracking-wide text-console-accent">{item.term}</dt>
              <dd className="mt-2 leading-relaxed text-console-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </CaseSection>

      <CaseSection id="steps" title={labels.steps}>
        <StepList steps={page.steps} labels={{ ...home.caseStudy, step: labels.step }} />
      </CaseSection>

      <CaseSection id="deliverables" title={labels.deliverables}>
        <ul className="grid gap-4 md:grid-cols-3">
          {page.deliverables.map((deliverable) => (
            <li key={deliverable.title} className="rounded-xl border border-console-line bg-console-surface p-5">
              <h3 className="font-semibold text-console-accent">{deliverable.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-console-muted">{deliverable.text}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-6 font-semibold">{labels.tools}</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {page.tools.map((tool) => (
            <li key={tool} className="rounded bg-console-surface px-2 py-1 font-code text-xs text-console-muted">
              {tool}
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="proof" title={labels.proof}>
        <ul className="space-y-4">
          {page.proof.map((proof) => (
            <li
              key={proof.title}
              className="rounded-xl border border-console-line p-5 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-6"
            >
              <p className="font-semibold">
                {/* « #missions » vise une section de l'accueil, « /projects/… » une étude de cas : toujours dans la langue de la page. */}
                <Link href={`/${locale}${proof.href}`} className="underline underline-offset-4 hover:text-console-accent">
                  {proof.title}
                </Link>
              </p>
              <p className="mt-2 leading-relaxed text-console-muted md:mt-0">{proof.text}</p>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="prerequisites" title={labels.prerequisites}>
        <ul className="list-inside list-disc space-y-2 text-console-muted">
          {page.prerequisites.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 leading-relaxed">{page.terms ?? labels.terms}</p>
      </CaseSection>

      {previous && next ? (
        <nav aria-label={labels.offerNav} className="mt-16 grid gap-4 sm:grid-cols-2">
          <Link
            href={`/${locale}/offers/${previous.slug}`}
            className="rounded-xl border border-console-line p-5 hover:border-console-accent"
          >
            <span className="block text-xs text-console-muted">{labels.previous}</span>
            <span className="mt-1 block font-semibold">{previous.card.title}</span>
          </Link>
          <Link
            href={`/${locale}/offers/${next.slug}`}
            className="rounded-xl border border-console-line p-5 text-right hover:border-console-accent"
          >
            <span className="block text-xs text-console-muted">{labels.next}</span>
            <span className="mt-1 block font-semibold">{next.card.title}</span>
          </Link>
        </nav>
      ) : null}

      <aside aria-labelledby="offer-cta-title" className="mt-12 rounded-xl border border-console-accent/40 p-6">
        <h2 id="offer-cta-title" className="text-xl font-semibold">
          {labels.ctaTitle}
        </h2>
        <p className="mt-2 text-console-muted">{labels.ctaText}</p>
        <div className="mt-4">
          <ContactLinks locale={locale} home={home} primary />
        </div>
      </aside>
    </article>
  );
}
