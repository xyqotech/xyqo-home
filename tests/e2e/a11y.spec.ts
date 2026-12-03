import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { offerPageSlugs } from '../../content';
import { projectSlugs } from '../../content/types';
import { locales } from '../../lib/i18n';

const paths = locales.flatMap((locale) => [
  `/${locale}`,
  ...projectSlugs.map((slug) => `/${locale}/projects/${slug}`),
  ...offerPageSlugs().map((slug) => `/${locale}/offers/${slug}`),
]);

for (const path of paths) {
  test(`axe ${path} : aucune violation grave`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const blocking = results.violations
      .filter((v) => v.impact === 'serious' || v.impact === 'critical')
      .map((v) => `${v.id} → ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`);
    expect(blocking).toEqual([]);
  });
}
