import { test, expect } from '@playwright/test';
import { getHome, getProject } from '../../content';
import { locales } from '../../lib/i18n';

// La vidéo Ytosign : jamais de lecture automatique (WCAG 2.2.2), rien de chargé avant le clic,
// et toujours la version de la langue de la page.
for (const locale of locales) {
  const labels = getHome(locale).caseStudy;
  const video = getProject(locale, 'ytosign').video;

  test(`${locale} · la vidéo Ytosign ne se charge qu'au clic, dans la langue de la page`, async ({ page }) => {
    expect(video).toBeDefined();
    if (!video) return;
    const mp4: string[] = [];
    page.on('request', (request) => {
      const { pathname } = new URL(request.url());
      if (pathname.endsWith('.mp4')) mp4.push(pathname);
    });

    await page.goto(`/${locale}/projects/ytosign`);
    const play = page.getByRole('button', { name: new RegExp(`^${labels.videoPlay}`) });
    await expect(play).toBeVisible();
    await expect(play).toContainText(`${video.seconds} s, ${labels.videoSilent}`);
    // next/image sert l'affiche par /_next/image?url=… : on y retrouve le fichier de la langue.
    await expect(play.locator('img')).toHaveAttribute('src', new RegExp(encodeURIComponent(video.poster)));
    await expect(page.getByText(video.description)).toBeVisible();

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

test('seules les études de cas qui ont une vidéo affichent un lecteur', async ({ page }) => {
  await page.goto('/fr/projects/qa360');
  await expect(page.getByRole('button', { name: new RegExp(`^${getHome('fr').caseStudy.videoPlay}`) })).toHaveCount(0);
});
