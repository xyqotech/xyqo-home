import { test, expect } from '@playwright/test';

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'contrôles HTTP : une seule exécution suffit');
});

test('accueil FR : canonical, hreflang et Open Graph', async ({ page }) => {
  await page.goto('/fr');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.xyqo.ai/fr');
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'https://www.xyqo.ai/en');
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
    'href',
    'https://www.xyqo.ai/fr',
  );
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'fr_FR');
  const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(ogImage).toBeTruthy();
});

test("étude de cas EN : canonical et hreflang vers l'équivalent FR", async ({ page }) => {
  await page.goto('/en/projects/qa360');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.xyqo.ai/en/projects/qa360');
  await expect(page.locator('link[rel="alternate"][hreflang="fr"]')).toHaveAttribute(
    'href',
    'https://www.xyqo.ai/fr/projects/qa360',
  );
  await expect(page).toHaveTitle(/QA360/);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_GB');
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'Bassirou Diop · XYQO');
  const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(ogImage).toBeTruthy();
  expect(ogImage).toContain('/en/opengraph-image');
});

test("l'image de partage est une PNG", async ({ request }) => {
  const response = await request.get('/fr/opengraph-image');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('image/png');
});

test('sitemap : 12 URL (2 accueils + 10 études de cas)', async ({ request }) => {
  const response = await request.get('/sitemap.xml');
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body.match(/<loc>/g)?.length).toBe(12);
  expect(body).toContain('https://www.xyqo.ai/en/projects/kalmqa-lab');
});

test('robots.txt annonce le sitemap et ferme /api/', async ({ request }) => {
  const body = await (await request.get('/robots.txt')).text();
  expect(body).toContain('Sitemap: https://www.xyqo.ai/sitemap.xml');
  expect(body).toContain('Disallow: /api/');
});
