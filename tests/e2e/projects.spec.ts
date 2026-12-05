import { test, expect } from '@playwright/test';
import { getHome, getProjects } from '../../content';
import { locales } from '../../lib/i18n';

for (const locale of locales) {
  const labels = getHome(locale).caseStudy;
  for (const project of getProjects(locale)) {
    test(`${locale} · ${project.slug}`, async ({ page }) => {
      const response = await page.goto(`/${locale}/projects/${project.slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.name);
      for (const id of ['problem', 'built', 'architecture', 'quality', 'next-steps']) {
        await expect(page.locator(`#${id}`)).toBeVisible();
      }
      // Une étude mesurée un autre jour que les autres affiche sa propre date, et pas la date commune.
      await expect(page.locator('#quality')).toContainText(project.measuredOn ?? labels.measuredOn);
      if (project.measuredOn) await expect(page.locator('#quality')).not.toContainText(labels.measuredOn);
      // « Avec <nom> » pour un produit ; son propre libellé pour une étude qui n'en est pas un.
      if (project.story) {
        await expect(page.locator('#overview')).toContainText(
          project.story.afterTerm ?? `${labels.after} ${project.name}`,
        );
      }
      await expect(page.locator('#built li')).toHaveCount(project.features.length);

      const hrefs = await page
        .locator('main a[href]')
        .evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href') ?? ''));
      if (project.repo.visibility === 'private') {
        expect(hrefs.filter((href) => href.includes('github.com'))).toEqual([]);
        await expect(page.locator('main')).toContainText(labels.codeOnRequest);
      } else {
        expect(hrefs).toContain(project.repo.url);
        // Un dépôt public affiche aussi sa licence, sans « code présenté sur demande ».
        await expect(page.locator('main')).toContainText(project.repo.license);
        await expect(page.locator('main')).not.toContainText(labels.codeOnRequest);
      }
      if (project.slug === 'contract-reader') {
        expect(hrefs).not.toContain('/contract-reader');
      }
      if (project.terminal) {
        // Le bloc qualité peut aussi contenir un extrait de test : on vise le terminal par sa légende.
        await expect(page.getByRole('figure', { name: labels.terminalCaption }).locator('pre')).toContainText(
          project.terminal[0],
        );
      }
    });
  }
}

test('le sélecteur de langue garde la même étude de cas', async ({ page }) => {
  await page.goto('/fr/projects/ytosign');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/projects\/ytosign$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('précédent / suivant bouclent sur les 6 projets', async ({ page }) => {
  const labels = getHome('fr').caseStudy;
  await page.goto('/fr/projects/qa360');
  const nav = page.getByRole('navigation', { name: labels.projectNav });
  await expect(nav.getByRole('link', { name: new RegExp(labels.previous) })).toHaveAttribute(
    'href',
    '/fr/projects/contract-reader',
  );
  await expect(nav.getByRole('link', { name: new RegExp(labels.next) })).toHaveAttribute(
    'href',
    '/fr/projects/senbimo',
  );
});

test('un projet inconnu renvoie 404', async ({ request }) => {
  expect((await request.get('/fr/projects/inconnu')).status()).toBe(404);
});
