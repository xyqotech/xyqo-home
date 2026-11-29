import { test, expect } from '@playwright/test';
import { getHome, getProjects } from '../../content';
import { SITE_CI_URL, SITE_TESTS_URL } from '../../content/shared';
import { locales } from '../../lib/i18n';

const coverageKeys = ['unit', 'e2e', 'focus', 'ci'] as const;

for (const locale of locales) {
  const home = getHome(locale);
  const { testing } = home;
  const projects = getProjects(locale);

  test.describe(`section Tests ${locale}`, () => {
    test('la matrice liste chaque produit puis ce site, avec leurs chiffres', async ({ page }) => {
      await page.goto(`/${locale}`);
      const section = page.locator('#tests');
      await expect(section.getByRole('heading', { level: 2 })).toHaveText(testing.title);
      const table = section.getByRole('table');
      await expect(table.getByRole('columnheader')).toHaveText([
        testing.columns.product,
        ...coverageKeys.map((key) => testing.columns[key]),
      ]);
      const rows = table.locator('tbody tr');
      await expect(rows).toHaveCount(projects.length + 1);
      for (let index = 0; index < projects.length; index++) {
        const project = projects[index];
        const row = rows.nth(index);
        await expect(row.getByRole('rowheader')).toContainText(project.name);
        await expect(row.getByRole('link')).toHaveAttribute('href', `/${locale}/projects/${project.slug}#quality`);
        for (const key of coverageKeys) await expect(row).toContainText(project.tests[key]);
      }
      const siteRow = rows.last();
      await expect(siteRow.getByRole('rowheader')).toContainText(testing.site.name);
      for (const key of coverageKeys) await expect(siteRow).toContainText(testing.site.coverage[key]);
    });

    test("une ligne de la matrice mène au bloc qualité de l'étude de cas", async ({ page }) => {
      await page.goto(`/${locale}`);
      await page.locator('#tests tbody tr').first().getByRole('link').click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/projects/${projects[0].slug}#quality$`));
      await expect(page.locator('#quality-title')).toBeInViewport();
    });

    test('ce site montre un extrait de son propre test et ses liens publics', async ({ page }) => {
      await page.goto(`/${locale}`);
      const box = page.locator('#tests-site');
      await expect(box.getByRole('heading', { level: 3 })).toHaveText(testing.site.title);
      await expect(box.locator('figure')).toContainText(testing.site.excerpt.file);
      await expect(box.locator('pre')).toContainText(testing.site.excerpt.code.split('\n')[0].trim());
      await expect(box.getByRole('link', { name: testing.site.repoLabel })).toHaveAttribute('href', SITE_TESTS_URL);
      await expect(box.getByRole('link', { name: testing.site.ciLabel })).toHaveAttribute('href', SITE_CI_URL);
    });

    test('le menu mène à la section Tests', async ({ page }) => {
      await page.goto(`/${locale}`);
      await page.getByRole('navigation', { name: home.nav.menuLabel }).getByRole('link', { name: home.nav.tests }).click();
      await expect(page).toHaveURL(/#tests$/);
      await expect(page.locator('#tests-title')).toBeInViewport();
    });

    test("chaque étude de cas montre son extrait de test, ou n'en montre aucun", async ({ page }) => {
      for (const project of projects) {
        await page.goto(`/${locale}/projects/${project.slug}`);
        const excerpt = page.locator('#quality figure[data-excerpt]');
        if (project.excerpt) {
          await expect(excerpt, project.slug).toContainText(project.excerpt.file);
          await expect(excerpt.locator('pre'), project.slug).toContainText(
            project.excerpt.code.split('\n')[0].trim(),
          );
          await expect(excerpt, project.slug).toContainText(project.excerpt.caption);
        } else {
          await expect(excerpt, project.slug).toHaveCount(0);
        }
      }
    });
  });
}
