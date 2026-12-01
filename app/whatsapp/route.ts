import { whatsappTarget } from '@/lib/whatsapp';

// Lu à chaque requête : changer le lien dans Vercel suffit, sans toucher au code.
export const dynamic = 'force-dynamic';

const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' };

export function GET() {
  const target = whatsappTarget(process.env.WHATSAPP_URL);
  if (!target) return new Response('WhatsApp indisponible.', { status: 404, headers });
  return new Response(null, { status: 302, headers: { ...headers, Location: target } });
}
