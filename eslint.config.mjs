import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

// Même périmètre que l'ancien .eslintrc.json : le script « lint » cible app, components, content, lib, tests et proxy.ts.
export default defineConfig([
  ...nextVitals,
  globalIgnores([
    '.next/**',
    'next-env.d.ts',
    'app/contract-reader/page.tsx',
    'app/api/**',
    'app/components/**',
    'app/hooks/**',
  ]),
]);
