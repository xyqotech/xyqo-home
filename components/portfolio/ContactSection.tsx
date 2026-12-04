import type { HomeContent } from '@/content/types';
import { BOOKING_URL, CONTACT_EMAIL, LINKEDIN_URL, cvPath } from '@/content/shared';
import type { Locale } from '@/lib/i18n';
import { WHATSAPP_PATH, whatsappTarget } from '@/lib/whatsapp';
import Section from './Section';

const linkClass =
  'inline-flex rounded-md border border-console-line px-4 py-2 font-semibold hover:border-console-accent hover:text-console-accent';

export default function ContactSection({ locale, content }: { locale: Locale; content: HomeContent }) {
  const { contact } = content;
  const email = (
    <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
      <span className="sr-only">{contact.emailLabel} : </span>
      {CONTACT_EMAIL}
    </a>
  );
  const booking = (
    <li>
      <a href={BOOKING_URL} className={linkClass}>
        {content.hero.ctaCall}
      </a>
    </li>
  );
  // Le bouton n'apparaît que si le lien WhatsApp sans numéro est réglé : jamais de bouton qui mène nulle part.
  const whatsapp = whatsappTarget(process.env.WHATSAPP_URL) ? (
    <li>
      <a href={WHATSAPP_PATH} rel="nofollow" className={linkClass}>
        {contact.whatsapp}
      </a>
    </li>
  ) : null;
  return (
    <Section id="contact" title={contact.title} intro={contact.intro}>
      <div className="grid gap-6 md:grid-cols-2">
        <div id="contact-job" className="scroll-mt-32 rounded-xl md:scroll-mt-24 border border-console-line bg-console-surface p-6">
          <h3 className="text-xl font-semibold">{contact.job.title}</h3>
          <p className="mt-3 text-console-muted">{contact.job.text}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            <li>
              <a href={LINKEDIN_URL} className={linkClass}>
                {contact.linkedin}
              </a>
            </li>
            <li>
              <a href={cvPath(locale)} className={linkClass} download>
                {contact.cv}
              </a>
            </li>
            <li>{email}</li>
            {booking}
            {whatsapp}
          </ul>
        </div>
        <div id="contact-mission" className="scroll-mt-32 rounded-xl md:scroll-mt-24 border border-console-line bg-console-surface p-6">
          <h3 className="text-xl font-semibold">{contact.mission.title}</h3>
          <p className="mt-3 text-console-muted">{contact.mission.text}</p>
          <ul className="mt-3 list-inside list-disc space-y-1 text-console-muted">
            {contact.mission.offers.map((offer) => (
              <li key={offer}>{offer}</li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-3">
            <li>{email}</li>
            {booking}
            {whatsapp}
            <li>
              <a href={LINKEDIN_URL} className={linkClass}>
                {contact.linkedin}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
