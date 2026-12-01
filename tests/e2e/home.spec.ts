import { test, expect } from '@playwright/test';
import { getHome, getProjects } from '../../content';
import { CONTACT_EMAIL } from '../../content/shared';
import { locales } from '../../lib/i18n';

for (const locale of locales) {
  const home = getHome(locale);

  test.describe(`accueil ${locale}`, () => {
    test('en-tête : nom, titre, promesse et 4 chiffres sourcés', async ({ page }) => {
      await page.goto(`/${locale}`);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(home.hero.name);
      const hero = page.locator('section[aria-labelledby="hero-title"]');
      await expect(hero).toContainText(home.hero.title);
      await expect(hero).toContainText(home.hero.promise);
      for (const metric of home.hero.metrics) {
        await expect(hero).toContainText(metric.value);
        await expect(hero).toContainText(metric.source);
      }
    });

    test("les deux appels à l'action mènent au contact", async ({ page }) => {
      await page.goto(`/${locale}`);
      await page.getByRole('link', { name: home.hero.ctaJob }).click();
      await expect(page).toHaveURL(/#contact-job$/);
      await expect(page.locator('#contact-job')).toBeInViewport();
      await page.goto(`/${locale}`);
      await page.getByRole('link', { name: home.hero.ctaMission }).click();
      await expect(page).toHaveURL(/#contact-mission$/);
      await expect(page.locator('#contact-mission')).toBeInViewport();
    });

    test("5 cartes de réalisations, dans l'ordre, vers leur étude de cas", async ({ page }) => {
      await page.goto(`/${locale}`);
      const cards = page.locator('#projects article');
      await expect(cards).toHaveCount(5);
      const projects = getProjects(locale);
      for (let index = 0; index < projects.length; index++) {
        const project = projects[index];
        const card = cards.nth(index);
        await expect(card.getByRole('heading')).toHaveText(project.name);
        await expect(card).toContainText(project.badge.label);
        await expect(card.getByRole('link')).toHaveAttribute('href', `/${locale}/projects/${project.slug}`);
      }
    });

    test('expertise, parcours, recommandations et contact sont présents', async ({ page }) => {
      await page.goto(`/${locale}`);
      for (const id of ['expertise', 'career', 'recommendations', 'contact']) {
        await expect(page.locator(`#${id}`)).toBeVisible();
      }
      await expect(page.locator('#career ol > li')).toHaveCount(home.career.entries.length);
      await expect(page.locator('#recommendations figure')).toHaveCount(4);
      await expect(page.locator(`#contact a[href="mailto:${CONTACT_EMAIL}"]`).first()).toBeVisible();
      await expect(page.locator('body')).not.toContainText('+33');
    });

    test('aucune erreur dans la console', async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(`/${locale}`);
      await page.waitForLoadState('networkidle');
      expect(errors).toEqual([]);
    });
  });
}

test("JSON-LD Person présent sur l'accueil", async ({ page }) => {
  await page.goto('/fr');
  const raw = await page.locator('script[type="application/ld+json"]').textContent();
  const data = JSON.parse(raw ?? '{}');
  expect(data['@type']).toBe('Person');
  expect(data.name).toBe('Bassirou Diop');
  expect(data.sameAs).toContain('https://www.linkedin.com/in/diopbassirou/');
});

for (const locale of locales) {
  test(`menu des sections visible et utilisable (${locale})`, async ({ page }) => {
    const { nav } = getHome(locale);
    await page.goto(`/${locale}`);
    const menu = page.getByRole('navigation', { name: nav.menuLabel });
    await expect(menu).toBeVisible();
    await menu.getByRole('link', { name: nav.career }).click();
    await expect(page).toHaveURL(/#career$/);
    await expect(page.locator('#career-title')).toBeInViewport();
  });
}
