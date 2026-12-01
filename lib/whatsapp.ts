/**
 * Contact WhatsApp sans numéro sur le site.
 * Le bouton pointe vers /whatsapp, qui redirige vers le lien du code QR WhatsApp (wa.me/qr/…) :
 * ce lien ne contient pas le numéro, qui n'apparaît qu'une fois la conversation ouverte dans WhatsApp.
 * Le lien vit dans la variable d'environnement WHATSAPP_URL (réglée dans Vercel) : jamais dans le dépôt ni dans la page.
 * Un lien classique (wa.me suivi du numéro) est refusé : sa redirection exposerait le numéro aux robots.
 */
export const WHATSAPP_PATH = '/whatsapp';

const LINK_WITHOUT_NUMBER = /^https:\/\/wa\.me\/(?:qr|message)\/[A-Za-z0-9]+$/;

export function whatsappTarget(value: string | undefined): string | null {
  const link = value?.trim();
  return link && LINK_WITHOUT_NUMBER.test(link) ? link : null;
}
