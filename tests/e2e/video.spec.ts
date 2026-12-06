import { test, expect } from '@playwright/test';
import { getHome, getProject } from '../../content';
import { projectSlugs } from '../../content/types';
import { formatDuration } from '../../lib/format';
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

// Le fil rouge de l'accueil : deux vidéos tournées en production, avec voix et sous-titres. Plus bas que la ligne de
// flottaison, leurs affiches se chargent à l'approche ; le MP4, seulement au clic, et la lecture garde le son.
for (const locale of locales) {
  const { videos } = getHome(locale).projectsSection.ecosystem;

  test(`${locale} · accueil : les vidéos du fil rouge ne se chargent qu'au clic, et jouent avec le son`, async ({ page }) => {
    const mp4: string[] = [];
    page.on('request', (request) => {
      const { pathname } = new URL(request.url());
      if (pathname.endsWith('.mp4')) mp4.push(pathname);
    });

    await page.goto(`/${locale}`);
    const group = page.getByRole('region', { name: videos.title });
    await expect(group).toBeVisible();
    const buttons = group.getByRole('button', { name: new RegExp(`^${videos.play}`) });
    await expect(buttons).toHaveCount(videos.items.length);

    for (const [index, { title, video }] of videos.items.entries()) {
      const figure = group.locator('figure').nth(index);
      await expect(figure.getByRole('heading', { name: title })).toBeVisible();
      const play = figure.getByRole('button');
      await expect(play).toContainText(`${formatDuration(video.seconds)}, ${videos.voice}`);
      await expect(play.locator('img')).toHaveAttribute('src', new RegExp(encodeURIComponent(video.poster)));
      await expect(play.locator('img')).toHaveAttribute('loading', 'lazy');
      await expect(figure.locator('figcaption')).toContainText(video.description);
      await expect(figure.locator('figcaption')).toContainText(videos.note);
    }

    // Avant le clic : aucun lecteur dans la page, aucune requête vers un MP4.
    await expect(page.locator('video')).toHaveCount(0);
    expect(mp4).toEqual([]);

    const [first] = videos.items;
    await buttons.first().click();
    const player = group.locator('video');
    await expect(player).toHaveAttribute('src', first.video.src);
    await expect(player).toBeFocused();
    expect(await player.evaluate((v: HTMLVideoElement) => !v.muted && v.controls)).toBe(true);
    await expect.poll(() => mp4).toContain(first.video.src);
    // L'autre vidéo reste une affiche : rien d'autre n'est téléchargé.
    expect(mp4.filter((src) => src !== first.video.src)).toEqual([]);
  });
}

test('seules les études de cas qui ont une vidéo affichent un lecteur', async ({ page }) => {
  expect(sansVideo.length).toBeGreaterThan(0);
  const lire = new RegExp(`^${getHome('fr').caseStudy.videoPlay}`);
  for (const slug of sansVideo) {
    await page.goto(`/fr/projects/${slug}`);
    await expect(page.getByRole('button', { name: lire }), slug).toHaveCount(0);
  }
});
