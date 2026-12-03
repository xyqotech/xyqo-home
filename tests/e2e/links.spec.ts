import { test, expect } from '@playwright/test';
import { offerPageSlugs } from '../../content';
import { projectSlugs } from '../../content/types';
import { locales } from '../../lib/i18n';
import { WHATSAPP_PATH } from '../../lib/whatsapp';

const paths = locales.flatMap((locale) => [
  `/${locale}`,
  ...projectSlugs.map((slug) => `/${locale}/projects/${slug}`),
  ...offerPageSlugs().map((slug) => `/${locale}/offers/${slug}`),
]);

test('tous les liens internes répondent sans erreur', async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'les liens sont identiques en mobile');
  const internal = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href]')
      .evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href') ?? ''));
    for (const href of hrefs) {
      if (href.startsWith('/')) internal.add(href.split('#')[0] || path);
    }
  }
  expect(internal.size).toBeGreaterThan(10);
  for (const href of Array.from(internal)) {
    // /whatsapp sort du site vers wa.me : sa redirection est vérifiée dans contact.spec.ts, sans la suivre.
    const response = await request.get(href, href === WHATSAPP_PATH ? { maxRedirects: 0 } : undefined);
    expect.soft(response.status(), href).toBeLessThan(400);
  }
});
