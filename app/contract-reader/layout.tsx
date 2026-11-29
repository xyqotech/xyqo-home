import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../styles/themes.css';
import DemoPausedBanner from './DemoPausedBanner';

export const metadata: Metadata = {
  title: 'Contract Reader · Xyqo.ai',
  description: "Prototype d'analyse de contrats PDF par l'IA. Démo momentanément indisponible.",
  icons: { icon: '/favicon.ico' },
  robots: { index: false, follow: true },
};

export default function ContractReaderLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <DemoPausedBanner />
        {children}
      </body>
    </html>
  );
}
