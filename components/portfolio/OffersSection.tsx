import type { HomeContent, Offer } from '@/content/types';
import { BOOKING_URL } from '@/content/shared';
import { WHATSAPP_PATH, whatsappTarget } from '@/lib/whatsapp';
import Section from './Section';

const buttonClass =
  'inline-flex rounded-md border border-console-line px-4 py-2 font-semibold hover:border-console-accent hover:text-console-accent';

function OfferCard({ offer, deliverablesLabel }: { offer: Offer; deliverablesLabel: string }) {
  return (
    <li className="rounded-xl border border-console-line bg-console-surface p-6">
      <h4 className="text-xl font-semibold">{offer.title}</h4>
      <p className="mt-3 text-console-muted">{offer.text}</p>
      <p className="mt-5 font-code text-xs uppercase tracking-wide text-console-accent">{deliverablesLabel}</p>
      <ul className="mt-2 list-inside list-disc space-y-1 text-console-muted">
        {offer.deliverables.map((deliverable) => (
          <li key={deliverable}>{deliverable}</li>
        ))}
      </ul>
    </li>
  );
}

/**
 * Offres sur mesure, en deux familles : ce que je fais pour le produit du client, puis ce que ses équipes
 * apprennent à faire seules. Jamais de prix ni de durée : tout part du besoin du client.
 */
export default function OffersSection({ content }: { content: HomeContent }) {
  const { offers, contact } = content;
  const { teams } = offers;
  const whatsapp = whatsappTarget(process.env.WHATSAPP_URL);
  return (
    <Section id="offers" title={offers.title} intro={offers.intro}>
      <h3 className="font-code text-sm uppercase tracking-wide text-console-muted">{offers.productTitle}</h3>
      <ul className="mt-4 grid gap-6 md:grid-cols-2">
        {offers.items.map((offer) => (
          <OfferCard key={offer.title} offer={offer} deliverablesLabel={offers.deliverablesLabel} />
        ))}
      </ul>

      <div id="offers-teams" className="mt-12 scroll-mt-28 md:scroll-mt-20">
        <h3 className="font-code text-sm uppercase tracking-wide text-console-muted">{teams.title}</h3>
        <p className="mt-2 max-w-3xl">{teams.intro}</p>
        <ul className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {teams.items.map((offer) => (
            <OfferCard key={offer.title} offer={offer} deliverablesLabel={offers.deliverablesLabel} />
          ))}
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
