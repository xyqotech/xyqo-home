import { test, expect } from '@playwright/test';
import { getHome, getProjects } from '../../content';
import { locales } from '../../lib/i18n';

for (const locale of locales) {
  const labels = getHome(locale).caseStudy.flow;

  for (const project of getProjects(locale)) {
    const flow = project.flow!;

    test(`${locale} · ${project.slug} : schéma animé, pas à pas et bloc par bloc`, async ({ page }) => {
      await page.goto(`/${locale}/projects/${project.slug}`);
      const section = page.locator('#architecture');
      const scenarios = section.getByRole('group', { name: labels.scenarios }).getByRole('button');
      await expect(scenarios).toHaveCount(flow.text.scenarios.length);

      // La lecture démarre seule ; Pause la fige (WCAG 2.2.2).
      await section.getByRole('button', { name: labels.pause, exact: true }).click();
      await expect(section.getByRole('button', { name: labels.play, exact: true })).toBeVisible();

      // Le dernier parcours, pas à pas : la phrase de l'étape, son numéro, la frise des états.
      const last = flow.text.scenarios.length - 1;
      const scenario = flow.text.scenarios[last];
      await scenarios.nth(last).click();
      await expect(scenarios.nth(last)).toHaveAttribute('aria-pressed', 'true');
      await expect(section.getByText(scenario.steps[0].text, { exact: true })).toBeVisible();
      await section.getByRole('button', { name: labels.next, exact: true }).click();
      await expect(section.getByText(scenario.steps[1].text, { exact: true })).toBeVisible();
      await expect(
        section.getByRole('group', { name: labels.steps }).getByRole('button', { name: `${labels.step} 2`, exact: true }),
      ).toHaveAttribute('aria-current', 'step');
      await expect(section.getByRole('list', { name: labels.states }).getByRole('listitem')).toHaveCount(
        scenario.states.length,
      );

      // Un bloc choisi : son rôle et la façon dont il est testé.
      const box = flow.layout.boxes[0];
      const node = flow.text.nodes[box.id];
      await section.getByRole('button', { name: `${node.title} ${node.subtitle}`, exact: true }).click();
      await expect(section.getByText(node.role, { exact: true })).toBeVisible();
      await expect(section.getByText(node.tested, { exact: true })).toBeVisible();

      // La version texte : toutes les étapes de tous les parcours, lisibles sans animation.
      await section.getByText(labels.textVersion, { exact: true }).click();
      const total = flow.text.scenarios.reduce((n, s) => n + s.steps.length, 0);
      await expect(section.locator('details').last().locator('ol > li')).toHaveCount(total);
    });
  }

  test(`${locale} : la lecture avance seule d'une étape à l'autre`, async ({ page }) => {
    await page.goto(`/${locale}/projects/senbimo`);
    // La lecture attend que le schéma soit à l'écran.
    await page.locator('#architecture').scrollIntoViewIfNeeded();
    const steps = page.locator('#architecture').getByRole('group', { name: labels.steps });
    await expect(steps.getByRole('button', { name: `${labels.step} 1`, exact: true })).toHaveAttribute(
      'aria-current',
      'step',
    );
    await expect(steps.getByRole('button', { name: `${labels.step} 2`, exact: true })).toHaveAttribute(
      'aria-current',
      'step',
      { timeout: 10_000 },
    );
  });

  test.describe('mouvement réduit', () => {
    test.use({ reducedMotion: 'reduce' });

    test(`${locale} : rien ne démarre seul`, async ({ page }) => {
      await page.goto(`/${locale}/projects/senbimo`);
      const section = page.locator('#architecture');
      await expect(section.getByRole('button', { name: labels.play, exact: true })).toBeVisible();
      // Plus long que la durée d'une étape : la lecture serait déjà passée à l'étape 2.
      await page.waitForTimeout(3_500);
      await expect(
        section.getByRole('group', { name: labels.steps }).getByRole('button', { name: `${labels.step} 1`, exact: true }),
      ).toHaveAttribute('aria-current', 'step');
    });
  });
}
