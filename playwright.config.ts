import { defineConfig, devices } from '@playwright/test';
import { TEST_WHATSAPP_URL } from './tests/whatsapp-test-link';

const PORT = 3100;
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: 0,
  reporter: isCI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    // En CI, on teste le build de production ; en local, le serveur de dev.
    command: isCI ? `npm run start -- -p ${PORT}` : `npm run dev -- -p ${PORT}`,
    url: `http://localhost:${PORT}/api/sample-contract`,
    // La redirection /whatsapp lit ce lien à chaque requête ; le bouton, lui, le lit au build (voir ci.yml).
    env: { WHATSAPP_URL: TEST_WHATSAPP_URL },
    reuseExistingServer: !isCI,
    timeout: 120_000,
  },
});
