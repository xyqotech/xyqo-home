import { ImageResponse } from 'next/og';
import { getHome } from '@/content';
import { isLocale, locales } from '@/lib/i18n';

// Le titre de la page d'accueil, identique dans les deux langues (un test le vérifie).
export const alt = getHome('fr').meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const home = getHome(isLocale(locale) ? locale : 'fr');
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: '#0b1424',
          color: '#e6f6fb',
        }}
      >
        <div style={{ fontSize: 28, color: '#22c3d6' }}>xyqo.ai</div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 20 }}>{home.hero.name}</div>
        <div style={{ fontSize: 34, color: '#9fc0d4', marginTop: 12 }}>{home.hero.title}</div>
        <div style={{ fontSize: 40, marginTop: 44, maxWidth: 1000, lineHeight: 1.25 }}>{home.hero.promise}</div>
      </div>
    ),
    { ...size },
  );
}
