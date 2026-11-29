import Link from 'next/link';

export default function RootNotFound() {
  return (
    <html lang="fr">
      <body className="grid min-h-screen place-items-center bg-console-bg text-console-text">
        <main className="max-w-md px-4 text-center">
          <p className="text-console-warn">404 · inconclusive</p>
          <h1 className="mt-2 text-2xl font-semibold">Page introuvable · Page not found</h1>
          <p className="mt-6 flex justify-center gap-6">
            <Link href="/fr" className="underline">
              Accueil (FR)
            </Link>
            <Link href="/en" className="underline" lang="en">
              Home (EN)
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
