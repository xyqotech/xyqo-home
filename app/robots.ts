import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/shared';
import { WHATSAPP_PATH } from '@/lib/whatsapp';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', WHATSAPP_PATH] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
