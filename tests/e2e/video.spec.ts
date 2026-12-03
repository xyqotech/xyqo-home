import { test, expect } from '@playwright/test';
import { getHome, getProject } from '../../content';
import { projectSlugs } from '../../content/types';
import { locales } from '../../lib/i18n';

// Les vidéos des études de cas : jamais de lecture automatique (WCAG 2.2.2), rien de chargé avant le clic,
// toujours la version de la langue de la page, et le texte qui la décrit juste dessous (WCAG 1.2.1).
const avecVideo = projectSlugs.filter((slug) => getProject('fr', slug).video);
const sansVideo = projectSlugs.filter((slug) => !getProject('fr', slug).video);

test('les études de cas Ytosign, kalmqa-lab, QA360 et SenBimo ont une vidéo', () => {
  expect(avecVideo).toEqual(expect.arrayContaining(['ytosign', 'kalmqa-lab', 'qa360', 'senbimo']));
});

for (const locale of locales) {
  const labels = getHome(locale).caseStudy;

  for (const slug of avecVideo) {
    const video = getProject(locale, slug).video;

    test(`${locale} · la vidéo ${slug} ne se charge qu'au clic, dans la langue de la page`, async ({ page }) => {
      expect(video).toBeDefined();
      if (!video) return;
      const mp4: string[] = [];
      page.on('request', (request) => {
        const { pathname } = new URL(request.url());
        if (pathname.endsWith('.mp4')) mp4.push(pathname);
      });

      await page.goto(`/${locale}/projects/${slug}`);
      const play = page.getByRole('button', { name: new RegExp(`^${labels.videoPlay}`) });
      await expect(play).toBeVisible();
      await expect(play).toContainText(`${video.seconds} s, ${labels.videoSilent}`);
      // next/image sert l'affiche par /_next/image?url=… : on y retrouve le fichier de la langue.
      await expect(play.locator('img')).toHaveAttribute('src', new RegExp(encodeURIComponent(video.poster)));
      // Sous la vidéo : ce qu'elle montre, puis sa légende propre ou, à défaut, la légende commune.
      const legende = page.locator('figure', { has: play }).locator('figcaption');
      await expect(legende).toContainText(video.description);
      await expect(legende).toContainText(video.note ?? labels.videoNote);

      // Avant le clic : aucun lecteur dans la page, aucune requête vers le MP4.
      await expect(page.locator('video')).toHaveCount(0);
      expect(mp4).toEqual([]);

      await play.click();
      const player = page.locator('video');
      await expect(player).toHaveAttribute('src', video.src);
      await expect(player).toBeFocused();
      expect(await player.evaluate((v: HTMLVideoElement) => v.muted && v.controls)).toBe(true);
      await expect.poll(() => mp4).toContain(video.src);
    });
  }
}

test('seules les études de cas qui ont une vidéo affichent un lecteur', async ({ page }) => {
  expect(sansVideo.length).toBeGreaterThan(0);
  const lire = new RegExp(`^${getHome('fr').caseStudy.videoPlay}`);
  for (const slug of sansVideo) {
    await page.goto(`/fr/projects/${slug}`);
    await expect(page.getByRole('button', { name: lire }), slug).toHaveCount(0);
  }
});
