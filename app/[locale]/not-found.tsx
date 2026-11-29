import Link from 'next/link';

export default function LocaleNotFound() {
  return (
    <section className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="font-code text-console-warn">404 · inconclusive</p>
      <h1 className="mt-2 text-2xl font-semibold">Page introuvable · Page not found</h1>
      <p className="mt-6 flex justify-center gap-6">
        <Link href="/fr" className="underline">
          Accueil (FR)
        </Link>
        <Link href="/en" className="underline" lang="en">
          Home (EN)
        </Link>
      </p>
    </section>
  );
}
