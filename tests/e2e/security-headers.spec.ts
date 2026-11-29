import { test, expect } from '@playwright/test';

const API_ORIGIN = 'https://xyqo-home.onrender.com';
const paths = ['/fr', '/en/projects/qa360', '/contract-reader'];

test.describe('en-têtes de sécurité', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'contrôles HTTP : une seule exécution suffit');
  });

  for (const path of paths) {
    test(`${path} : en-têtes présents`, async ({ request }) => {
      const headers = (await request.get(path)).headers();
      expect(headers['x-frame-options']).toBe('DENY');
      expect(headers['x-content-type-options']).toBe('nosniff');
      expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
      expect(headers['permissions-policy']).toContain('camera=()');
      expect(headers['permissions-policy']).toContain('microphone=()');
      expect(headers['permissions-policy']).toContain('geolocation=()');
      const csp = headers['content-security-policy'] ?? '';
      for (const directive of ["default-src 'self'", "object-src 'none'", "frame-ancestors 'none'", "base-uri 'self'"]) {
        expect(csp).toContain(directive);
      }
    });
  }

  test('la démo Contract Reader peut joindre son API', async ({ request }) => {
    const csp = (await request.get('/contract-reader')).headers()['content-security-policy'] ?? '';
    const connectSrc = csp.split(';').map((d) => d.trim()).find((d) => d.startsWith('connect-src')) ?? '';
    expect(connectSrc).toContain(API_ORIGIN);
  });
});

for (const path of paths) {
  test(`${path} : aucune violation de la CSP`, async ({ page }) => {
    const violations: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error' && /Content Security Policy/i.test(message.text())) {
        violations.push(message.text());
      }
    });
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    expect(violations).toEqual([]);
  });
}
