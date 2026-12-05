import { test, expect } from '@playwright/test';
import { getHome, getProjects } from '../../content';
import { locales } from '../../lib/i18n';

for (const locale of locales) {
  const home = getHome(locale);
  const labels = home.caseStudy;

  for (const project of getProjects(locale)) {
    const story = project.story;
    if (!story) {
      test(`${locale} · ${project.slug} : pas encore de lecture rapide`, async ({ page }) => {
        await page.goto(`/${locale}/projects/${project.slug}`);
        await expect(page.locator('#overview')).toHaveCount(0);
        await expect(page.getByRole('link', { name: labels.skipToTechnical })).toHaveCount(0);
        await expect(page.locator('#problem')).toBeVisible();
      });
      continue;
    }

    test(`${locale} · ${project.slug} : lecture rapide puis partie technique`, async ({ page }) => {
      await page.goto(`/${locale}/projects/${project.slug}`);

      const overview = page.locator('#overview');
      await expect(overview.getByRole('heading', { level: 2 })).toHaveText(labels.overview);
      await expect(overview).toContainText(story.audience);
      await expect(overview).toContainText(story.before);
      // « Avec <nom> » pour un produit ; son propre libellé pour une étude qui n'en est pas un.
      await expect(overview).toContainText(story.afterTerm ?? `${labels.after} ${project.name}`);
      await expect(overview).toContainText(story.context);

      const steps = page.locator('#how-it-works ol > li');
      await expect(steps).toHaveCount(story.steps.length);
      for (const [index, step] of story.steps.entries()) {
        await expect(steps.nth(index).getByRole('heading', { level: 3 })).toHaveText(step.title);
        await expect(steps.nth(index).locator('svg')).toHaveAttribute('aria-hidden', 'true');
        // Une capture réelle sous l'étape quand elle existe : décrite, légendée, et qui s'ouvre en grand.
        const figure = steps.nth(index).locator('figure');
        if (!step.shot) {
          await expect(figure).toHaveCount(0);
          continue;
        }
        const image = figure.getByRole('img', { name: step.shot.alt, exact: true });
        await expect(image).toBeVisible();
        await expect(figure.getByRole('link')).toHaveAttribute('href', step.shot.src);
        await expect(figure.locator('figcaption')).toHaveText(
          step.shot.source === 'public' ? labels.shotNotePublic : labels.shotNote,
        );
      }

      await expect(page.locator('#decisions li')).toHaveCount(story.decisions.length);
      await expect(page.locator('#glossary dt')).toHaveCount(story.glossary.length);

      const demonstrates = page.locator('#demonstrates');
      await expect(demonstrates.getByRole('heading', { name: labels.forRecruiter })).toBeVisible();
      await expect(demonstrates.getByRole('heading', { name: labels.forClient })).toBeVisible();
      await expect(demonstrates).toContainText(story.cta);
      await expect(demonstrates.getByRole('link', { name: labels.ctaButton })).toHaveAttribute(
        'href',
        `/${locale}#contact`,
      );

      // La lecture rapide précède la partie technique, et un lien permet de sauter directement à celle-ci.
      const order = await page
        .locator('main section[id], main div[id="under-the-hood"]')
        .evaluateAll((nodes) => nodes.map((node) => node.id));
      expect(order.indexOf('overview')).toBeLessThan(order.indexOf('under-the-hood'));
      expect(order.indexOf('under-the-hood')).toBeLessThan(order.indexOf('problem'));
      await page.getByRole('link', { name: labels.skipToTechnical }).click();
      await expect(page).toHaveURL(/#under-the-hood$/);
      await expect(page.locator('#under-the-hood')).toBeInViewport();
    });
  }

  test(`accueil ${locale} : « pour qui » sur les cartes et fil rouge entre trois produits`, async ({ page }) => {
    await page.goto(`/${locale}`);
    for (const project of getProjects(locale)) {
      const card = page.locator('#projects article').filter({ has: page.getByRole('heading', { name: project.name }) });
      if (project.story) await expect(card).toContainText(project.story.audience);
      else await expect(card).not.toContainText(home.projectsSection.audienceLabel);
    }

    const { ecosystem } = home.projectsSection;
    const figure = page.getByRole('figure', { name: ecosystem.title });
    await expect(figure).toBeVisible();
    const hrefs = await figure.getByRole('link').evaluateAll((links) => links.map((a) => a.getAttribute('href')));
    expect(hrefs).toEqual(ecosystem.nodes.map((node) => `/${locale}/projects/${node.slug}`));
    for (const label of ecosystem.links) await expect(figure).toContainText(label);
  });
}
