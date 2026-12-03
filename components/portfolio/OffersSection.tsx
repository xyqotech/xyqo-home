import Link from 'next/link';
import type { HomeContent, Offer } from '@/content/types';
import { offerPageSlugs } from '@/content';
import { BOOKING_URL } from '@/content/shared';
import { WHATSAPP_PATH, whatsappTarget } from '@/lib/whatsapp';
import Section from './Section';

const buttonClass =
  'inline-flex rounded-md border border-console-line px-4 py-2 font-semibold hover:border-console-accent hover:text-console-accent';

/**
 * Une carte d'offre. Quand l'offre a sa page, le titre porte le lien et son pseudo-élément couvre toute la carte :
 * la carte entière est cliquable, mais le nom du lien reste le titre seul (pas toute la carte lue comme un lien).
 */
function OfferCard({
  offer,
  deliverablesLabel,
  href,
  more,
}: {
  offer: Offer;
  deliverablesLabel: string;
  href?: string;
  more: string;
}) {
  return (
    <li
      className={`rounded-xl border border-console-line bg-console-surface p-6${
        href ? ' relative flex flex-col transition-colors hover:border-console-accent' : ''
      }`}
    >
      <h4 className="text-xl font-semibold">
        {href ? (
          <Link
            href={href}
            className="after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-console-accent"
          >
            {offer.title}
          </Link>
        ) : (
          offer.title
        )}
      </h4>
      <p className="mt-3 text-console-muted">{offer.text}</p>
      <p className="mt-5 font-code text-xs uppercase tracking-wide text-console-accent">{deliverablesLabel}</p>
      <ul className="mt-2 list-inside list-disc space-y-1 text-console-muted">
        {offer.deliverables.map((deliverable) => (
          <li key={deliverable}>{deliverable}</li>
        ))}
      </ul>
      {href ? (
        // Repère visuel seulement : le lien, pour le clavier et les lecteurs d'écran, est le titre.
        <p aria-hidden="true" className="mt-auto pt-5 text-sm font-semibold text-console-accent">
          {more} →
        </p>
      ) : null}
    </li>
  );
}

/**
 * Offres sur mesure, en deux familles : ce que je fais pour le produit du client, puis ce que ses équipes
 * apprennent à faire seules. Jamais de prix ni de durée : tout part du besoin du client.
 */
export default function OffersSection({ content }: { content: HomeContent }) {
  const { offers, contact } = content;
  const withPage = new Set(offerPageSlugs());
  const card = (offer: Offer) => (
    <OfferCard
      key={offer.slug}
      offer={offer}
      deliverablesLabel={offers.deliverablesLabel}
      href={withPage.has(offer.slug) ? `/${content.locale}/offers/${offer.slug}` : undefined}
      more={offers.more}
    />
  );
  const { teams } = offers;
  const whatsapp = whatsappTarget(process.env.WHATSAPP_URL);
  return (
    <Section id="offers" title={offers.title} intro={offers.intro}>
      <h3 className="font-code text-sm uppercase tracking-wide text-console-muted">{offers.productTitle}</h3>
      <ul className="mt-4 grid gap-6 md:grid-cols-2">
        {offers.items.map(card)}
      </ul>

      <div id="offers-teams" className="mt-12 scroll-mt-28 md:scroll-mt-20">
        <h3 className="font-code text-sm uppercase tracking-wide text-console-muted">{teams.title}</h3>
        <p className="mt-2 max-w-3xl">{teams.intro}</p>
        <ul className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {teams.items.map(card)}
        </ul>
        <p className="mt-6 max-w-4xl">
          <span className="font-semibold">{teams.proofLabel}</span> {teams.proof}
        </p>
        <p className="mt-2 max-w-4xl text-console-muted">{teams.format}</p>
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-xl border border-dashed border-console-line p-6 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl">{offers.terms}</p>
        <ul className="flex flex-wrap gap-3">
          <li>
            <a href="#contact-mission" className={buttonClass}>
              {offers.cta}
            </a>
          </li>
          <li>
            <a href={BOOKING_URL} className={buttonClass}>
              {content.hero.ctaCall}
            </a>
          </li>
          {whatsapp ? (
            <li>
              <a href={WHATSAPP_PATH} rel="nofollow" className={buttonClass}>
                {contact.whatsapp}
              </a>
            </li>
          ) : null}
        </ul>
      </div>
    </Section>
  );
}
