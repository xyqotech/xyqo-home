import { test, expect } from '@playwright/test';
import { getProjects } from '../../content';
import { cvPath } from '../../content/shared';
import { locales } from '../../lib/i18n';

test('le CV est servi en PDF dans chaque langue', async ({ request }) => {
  for (const locale of locales) {
    const response = await request.get(cvPath(locale));
    expect(response.status(), locale).toBe(200);
    expect(response.headers()['content-type'], locale).toContain('application/pdf');
  }
});

test('chaque visuel déclaré existe, avec un texte alternatif', async ({ request }) => {
  for (const locale of locales) {
    for (const project of getProjects(locale)) {
      for (const media of project.media) {
        expect(media.alt.trim(), `${project.slug} ${media.src}`).not.toBe('');
        expect(media.width, media.src).toBeGreaterThan(0);
        expect(media.height, media.src).toBeGreaterThan(0);
        const response = await request.get(media.src);
        expect(response.status(), media.src).toBe(200);
      }
    }
  }
});

test('SenBimo, Ytosign et Contract Reader ont au moins un visuel', () => {
  const projects = getProjects('fr');
  for (const slug of ['senbimo', 'ytosign', 'contract-reader']) {
    expect(projects.find((p) => p.slug === slug)?.media.length ?? 0).toBeGreaterThan(0);
  }
});
