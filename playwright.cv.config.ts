import { defineConfig } from '@playwright/test';

// « npm run cv:pdf » : génère les CV PDF à partir du contenu du site. Ce n'est pas une suite de tests.
export default defineConfig({
  testDir: './cv',
  reporter: [['list']],
  use: { browserName: 'chromium' },
});
