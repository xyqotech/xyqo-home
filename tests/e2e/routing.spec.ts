import { test, expect } from '@playwright/test';

function pathOf(location: string | undefined): string {
  return new URL(location ?? '', 'http://localhost').pathname;
}

test.describe('redirection de la racine selon Accept-Language', () => {
  const cases: [string, string][] = [
    ['de-DE,de;q=0.9', '/fr'],
    ['fr-FR,fr;q=0.9,en;q=0.8', '/fr'],
    ['en-US,en;q=0.9,fr;q=0.8', '/en'],
  ];
  for (const [header, expected] of cases) {
    test(`${header} → ${expected}`, async ({ request }) => {
      const response = await request.get('/', { maxRedirects: 0, headers: { 'Accept-Language': header } });
      expect(response.status()).toBe(307);
      expect(pathOf(response.headers()['location'])).toBe(expected);
    });
  }

  test('la query string (UTM) est conservée à la redirection', async ({ request }) => {
    const response = await request.get('/?utm_source=linkedin', {
      maxRedirects: 0,
      headers: { 'Accept-Language': 'en' },
    });
    expect(response.status()).toBe(307);
    const url = new URL(response.headers()['location'] ?? '', 'http://localhost');
    expect(url.pathname).toBe('/en');
    expect(url.search).toBe('?utm_source=linkedin');
  });
});

test('/fr et /en répondent, avec la bonne langue de document', async ({ page }) => {
  for (const locale of ['fr', 'en']) {
    const response = await page.goto(`/${locale}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
  }
});

test('une langue inconnue renvoie 404', async ({ request }) => {
  expect((await request.get('/de')).status()).toBe(404);
});

test('le sélecteur de langue bascule /fr → /en', async ({ page }) => {
  await page.goto('/fr');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test.describe('non-régression de la démo Contract Reader', () => {
  test('/contract-reader répond et affiche le bandeau « démo en pause »', async ({ page }) => {
    const response = await page.goto('/contract-reader');
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    const banner = page.getByRole('status').filter({ hasText: 'Démo momentanément indisponible' });
    await expect(banner).toContainText('Démo momentanément indisponible');
    await expect(banner.getByRole('link')).toHaveAttribute('href', '/fr/projects/contract-reader');
  });

  test("l'API du contrat d'exemple répond toujours", async ({ request }) => {
    expect((await request.get('/api/sample-contract')).status()).toBe(200);
  });
});
