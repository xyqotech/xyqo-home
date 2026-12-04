import { test, expect } from '@playwright/test';
import { getHome } from '../../content';
import { clientLogos, cvPath } from '../../content/shared';
import { locales } from '../../lib/i18n';
import { TEST_WHATSAPP_URL } from '../whatsapp-test-link';

for (const locale of locales) {
  const home = getHome(locale);

  test.describe(`offres, logos et contact ${locale}`, () => {
    test('le lien CV du contact télécharge le CV de la langue de la page', async ({ page }) => {
      await page.goto(`/${locale}`);
      const cv = page.locator('#contact').getByRole('link', { name: home.contact.cv });
      await expect(cv).toHaveAttribute('href', cvPath(locale));
      await expect(cv).toHaveAttribute('download', '');
    });

    test('le bandeau montre chaque entreprise une fois aux lecteurs d’écran, et se met en pause', async ({ page }) => {
      await page.goto(`/${locale}`);
      const band = page.locator('#clients');
      await expect(band.getByRole('heading', { name: home.career.clients.title })).toBeVisible();
      const read = band.locator('ul[aria-labelledby="clients-title"] img');
      await expect(read).toHaveCount(clientLogos.length);
      for (const [index, logo] of clientLogos.entries()) await expect(read.nth(index)).toHaveAttribute('alt', logo.name);
      await expect(band.locator('ul[data-copy]')).toHaveAttribute('aria-hidden', 'true');

      const track = band.locator('[data-track]');
      const state = () => track.evaluate((element) => getComputedStyle(element).animationPlayState);
      await expect.poll(state).toBe('running');
      await band.getByRole('button', { name: home.career.clients.pause }).click();
      await expect.poll(state).toBe('paused');
      await band.getByRole('button', { name: home.career.clients.play }).click();
      await page.mouse.move(0, 0);
      await expect.poll(state).toBe('running');
    });

    test('mouvement réduit : rien ne défile, une seule liste, pas de bouton', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(`/${locale}`);
      const band = page.locator('#clients');
      await expect(band.locator('[data-track]')).toHaveCSS('animation-name', 'none');
      await expect(band.locator('ul[data-copy]')).toBeHidden();
      await expect(band.getByRole('button', { name: home.career.clients.pause })).toBeHidden();
      await expect(band.locator('ul[aria-labelledby="clients-title"] img').last()).toBeVisible();
    });

    test('offres sur mesure : les cartes, la règle du sur-mesure et le chemin vers le contact', async ({ page }) => {
      await page.goto(`/${locale}`);
      const offers = page.locator('#offers');
      await expect(offers.getByRole('heading', { level: 3 })).toHaveText([home.offers.productTitle, home.offers.teams.title]);
      await expect(offers.getByRole('heading', { level: 4 })).toHaveText(
        [...home.offers.items, ...home.offers.teams.items].map((offer) => offer.title),
      );
      await expect(offers).toContainText(home.offers.terms);
      await expect(offers).toContainText(home.offers.teams.proof);
      await expect(offers).toContainText(home.offers.teams.format);
      await expect(page.locator(`header a[href="/${locale}#offers"]`)).toHaveText(home.nav.offers);
      await offers.getByRole('link', { name: home.offers.cta }).click();
      await expect(page).toHaveURL(/#contact-mission$/);
    });

    test('WhatsApp : des boutons vers /whatsapp, et aucun lien wa.me dans la page', async ({ page }) => {
      const response = await page.goto(`/${locale}`);
      const html = (await response?.text()) ?? '';
      expect(html).not.toContain('wa.me');
      await expect(page.locator('#contact').getByRole('link', { name: home.contact.whatsapp })).toHaveCount(2);
      await expect(page.locator('#offers').getByRole('link', { name: home.contact.whatsapp })).toHaveCount(1);
      for (const link of await page.locator('a[href="/whatsapp"]').all()) {
        await expect(link).toHaveAttribute('rel', 'nofollow');
      }
    });
  });
}

test('/whatsapp redirige vers le lien sans numéro, hors cache et hors index', async ({ request }) => {
  const response = await request.get('/whatsapp', { maxRedirects: 0 });
  expect(response.status()).toBe(302);
  expect(response.headers()['location']).toBe(TEST_WHATSAPP_URL);
  expect(response.headers()['x-robots-tag']).toContain('noindex');
  expect(response.headers()['cache-control']).toContain('no-store');
  const robotsTxt = await (await request.get('/robots.txt')).text();
  expect(robotsTxt).toContain('Disallow: /whatsapp');
});
