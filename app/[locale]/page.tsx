import { notFound } from 'next/navigation';
import { getHome } from '@/content';
import { isLocale } from '@/lib/i18n';

export default function HomePage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const home = getHome(params.locale);
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h1 className="text-4xl font-semibold">{home.hero.name}</h1>
    </section>
  );
}
