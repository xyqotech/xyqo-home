import type { Locale } from './i18n';

/** « 1 min 16 s », la même en français et en anglais ; espaces insécables entre chaque nombre et son unité. */
export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  const parts = [minutes ? `${minutes}\u00a0min` : '', rest || !minutes ? `${rest}\u00a0s` : ''];
  return parts.filter(Boolean).join('\u00a0');
}

/** « avril 2026 » / « April 2026 », sans dépendre du fuseau de la machine. */
export function formatMonthYear(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
