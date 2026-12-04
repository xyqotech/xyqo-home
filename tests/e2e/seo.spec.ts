import { test, expect } from '@playwright/test';
import { getHome, getOffer, offerPageSlugs } from '../../content';
import { projectSlugs } from '../../content/types';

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
  // Le texte de remplacement de l'image de partage est le titre de la page d'accueil.
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', getHome('fr').meta.title);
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
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', getHome('en').meta.title);
});

test("l'image de partage est une PNG", async ({ request }) => {
  const response = await request.get('/fr/opengraph-image');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('image/png');
});

test("page d'offre FR : canonical, hreflang vers l'équivalent EN, titre et Open Graph", async ({ page }) => {
  const slug = offerPageSlugs()[0];
  const offre = slug ? getOffer('fr', slug) : undefined;
  expect(offre).toBeDefined();
  if (!slug || !offre) return;
  await page.goto(`/fr/offers/${slug}`);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://www.xyqo.ai/fr/offers/${slug}`);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
    'href',
    `https://www.xyqo.ai/en/offers/${slug}`,
  );
  await expect(page).toHaveTitle(`${offre.card.title} · Bassirou Diop`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', offre.card.text);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'fr_FR');
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', getHome('fr').meta.title);
});

test('sitemap : les accueils, les études de cas et les pages d\'offres, dans les deux langues', async ({ request }) => {
  const response = await request.get('/sitemap.xml');
  expect(response.status()).toBe(200);
  const body = await response.text();
  // 2 langues × (accueil + études de cas + offres qui ont leur page).
  expect(body.match(/<loc>/g)?.length).toBe(2 * (1 + projectSlugs.length + offerPageSlugs().length));
  expect(body).toContain('https://www.xyqo.ai/en/projects/kalmqa-lab');
  for (const slug of offerPageSlugs()) {
    expect(body).toContain(`https://www.xyqo.ai/fr/offers/${slug}`);
    expect(body).toContain(`https://www.xyqo.ai/en/offers/${slug}`);
  }
});

test('robots.txt annonce le sitemap et ferme /api/', async ({ request }) => {
  const body = await (await request.get('/robots.txt')).text();
  expect(body).toContain('Sitemap: https://www.xyqo.ai/sitemap.xml');
  expect(body).toContain('Disallow: /api/');
});
