import Link from 'next/link';

export default function DemoPausedBanner() {
  return (
    <div role="status" className="bg-amber-100 px-4 py-3 text-center text-sm text-amber-950">
      <strong>Démo momentanément indisponible.</strong> Le service d&apos;analyse est en pause.{' '}
      <Link href="/fr/projects/contract-reader" className="font-semibold underline">
        Voir l&apos;étude de cas
      </Link>
    </div>
  );
}
