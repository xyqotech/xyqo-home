import { test, expect } from '@playwright/test';
import { getHome, getProjects } from '../../content';
import { BOOKING_URL, CONTACT_EMAIL, recommendations } from '../../content/shared';
import { locales } from '../../lib/i18n';

for (const locale of locales) {
  const home = getHome(locale);

  test.describe(`accueil ${locale}`, () => {
    test('en-tête : nom, titre, promesse et 4 chiffres sourcés', async ({ page }) => {
      await page.goto(`/${locale}`);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(home.hero.name);
      const hero = page.locator('section[aria-labelledby="hero-title"]');
      await expect(hero).toContainText(home.hero.brandLine);
      await expect(hero).toContainText(home.hero.title);
      await expect(hero).toContainText(home.hero.founder);
      await expect(hero).toContainText(home.hero.promise);
      for (const metric of home.hero.metrics) {
        await expect(hero).toContainText(metric.value);
        await expect(hero).toContainText(metric.source);
      }
    });

    test("en-tête : la marque avant le nom, les boutons avant les chiffres", async ({ page }) => {
      await page.goto(`/${locale}`);
      const hero = page.locator('section[aria-labelledby="hero-title"]');
      const order = await hero.evaluate((section, brandLine) => {
        const before = (a: Element | null | undefined, b: Element | null) =>
          Boolean(a && b && a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
        const brand = [...section.querySelectorAll('p')].find((p) => p.textContent === brandLine);
        return {
          brandBeforeName: before(brand, section.querySelector('h1')),
          buttonsBeforeMetrics: before(section.querySelector('a[href="#contact-job"]'), section.querySelector('dl')),
        };
      }, home.hero.brandLine);
      expect(order).toEqual({ brandBeforeName: true, buttonsBeforeMetrics: true });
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

    test("la preuve d'abord : logos, missions et offres avant la méthode, le reste ensuite", async ({ page }) => {
      await page.goto(`/${locale}`);
      const order = await page
        .locator('main section[id]')
        .evaluateAll((sections) => sections.map((section) => section.id));
      expect(order).toEqual([
        'clients',
        'missions',
        'offers',
        'method',
        'projects',
        'tests',
        'expertise',
        'career',
        'recommendations',
        'contact',
      ]);
    });

    test('missions clients : résultat chiffré et recommandation de l’entreprise, dans sa langue', async ({ page }) => {
      await page.goto(`/${locale}`);
      const cards = page.locator('#missions article');
      await expect(cards).toHaveCount(home.missions.items.length);
      for (const [index, mission] of home.missions.items.entries()) {
        const card = cards.nth(index);
        await expect(card.getByRole('heading', { level: 3 })).toHaveText(mission.company);
        await expect(card).toContainText(mission.result);
        const quote = recommendations.find((r) => r.company === mission.company);
        if (quote) await expect(card.locator('blockquote')).toHaveAttribute('lang', quote.lang);
        else await expect(card.locator('blockquote')).toHaveCount(0);
      }
      const hero = page.locator('section[aria-labelledby="hero-title"]');
      await expect(hero.getByRole('link', { name: home.hero.ctaCall })).toHaveAttribute('href', BOOKING_URL);
      await expect(page.locator('#offers').getByRole('link', { name: home.hero.ctaCall })).toHaveAttribute('href', BOOKING_URL);
      await expect(page.locator('#contact').getByRole('link', { name: home.hero.ctaCall })).toHaveCount(2);
    });

    test('expertise, parcours, recommandations et contact sont présents', async ({ page }) => {
      await page.goto(`/${locale}`);
      for (const id of ['expertise', 'career', 'recommendations', 'contact']) {
        await expect(page.locator(`#${id}`)).toBeVisible();
      }
      // Un titre par pilier, plus celui du coach.
      const pillars = home.expertise.pillars;
      await expect(page.locator('#expertise h3')).toHaveCount(pillars.length + 1);
      // Sur deux colonnes (768 px et plus), le dernier pilier (l'IA) prend toute la largeur ;
      // sur mobile, une seule colonne : toutes les cartes ont déjà la même largeur.
      const first = (await page.locator('#expertise li:has(> h3)').first().boundingBox())?.width ?? 0;
      const last =
        (await page.locator('#expertise li:has(> h3)', { hasText: pillars[pillars.length - 1].title }).boundingBox())
          ?.width ?? 0;
      if ((page.viewportSize()?.width ?? 0) >= 768) expect(last).toBeGreaterThan(first * 1.5);
      else expect(Math.round(last)).toBe(Math.round(first));
      await expect(page.locator('#career ol > li')).toHaveCount(home.career.entries.length);
      // Les recommandations citées dans une mission client ne sont pas répétées plus bas.
      const companies = home.missions.items.map((mission) => mission.company);
      await expect(page.locator('#recommendations figure')).toHaveCount(
        recommendations.filter((r) => !companies.includes(r.company)).length,
      );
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
