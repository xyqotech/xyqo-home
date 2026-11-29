import type { ReactNode } from 'react';
import './globals.css';

// Racine « transparente » (schéma next-intl) : /[locale], /contract-reader et not-found
// posent chacun leur propre <html>.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
