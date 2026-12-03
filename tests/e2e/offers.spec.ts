import { test, expect, type Page } from '@playwright/test';
import { getHome, getOffer, offerPageSlugs } from '../../content';
import { offerSlugs } from '../../content/types';
import { BOOKING_URL } from '../../content/shared';
import { locales } from '../../lib/i18n';

// Les cartes « Offres sur mesure » de l'accueil mènent à la page de leur offre, dans la langue de l'accueil.
// Une offre n'a de page que si elle existe en FR et en EN ; sinon sa carte reste sans lien, et son adresse renvoie une 404.
const avecPage = offerPageSlugs();
const sansPage = offerSlugs.filter((slug) => !avecPage.includes(slug));

const lienDe = (page: Page, titre: string) => page.locator('#offers h4').getByRole('link', { name: titre, exact: true });
const carteDe = (page: Page, titre: string) =>
  page.locator('#offers li').filter({ has: page.getByRole('heading', { level: 4, name: titre, exact: true }) });

test('les 7 offres ont leur page', () => {
  expect(avecPage).toEqual([...offerSlugs]);
});

for (const locale of locales) {
  const home = getHome(locale);
  const labels = home.offerPage;
  const cartes = [...home.offers.items, ...home.offers.teams.items];
  const pilote = cartes.find((carte) => carte.slug === avecPage[0]);
  if (!pilote) throw new Error(`carte introuvable : ${avecPage[0]}`);

  test(`${locale} · chaque carte qui a sa page y mène par son titre, les autres restent sans lien`, async ({ page }) => {
    await page.goto(`/${locale}`);
    for (const carte of cartes) {
      const lien = lienDe(page, carte.title);
      if (avecPage.includes(carte.slug)) {
        await expect(lien, carte.slug).toHaveAttribute('href', `/${locale}/offers/${carte.slug}`);
      } else {
        await expect(lien, carte.slug).toHaveCount(0);
        await expect(page.getByRole('heading', { level: 4, name: carte.title, exact: true })).toHaveCount(1);
      }
    }
    // « Voir l'offre → » n'est qu'un repère visuel : la carte n'a qu'un lien, nommé par son titre.
    const reperes = page.locator('#offers [aria-hidden="true"]', { hasText: home.offers.more });
    await expect(reperes).toHaveCount(avecPage.length);
    await expect(page.locator('#offers').getByRole('link', { name: home.offers.more })).toHaveCount(0);
  });

  test(`${locale} · un clic sur le corps de la carte ouvre la page de l'offre`, async ({ page }) => {
    await page.goto(`/${locale}`);
    // On clique sur l'accroche, qui n'est pas un lien : c'est le pseudo-élément du titre, étendu à la carte, qui le reçoit.
    const accroche = carteDe(page, pilote.title).locator('p').first();
    await accroche.scrollIntoViewIfNeeded();
    const box = await accroche.boundingBox();
    expect(box).not.toBeNull();
    if (!box) return;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(page).toHaveURL(new RegExp(`/${locale}/offers/${pilote.slug}$`));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(pilote.title);
  });

  test(`${locale} · au clavier : le titre prend le focus, la carte entière s'entoure, Entrée ouvre la page`, async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'navigation au clavier : sur ordinateur');
    await page.goto(`/${locale}`);
    const lien = lienDe(page, pilote.title);
    await lien.focus();
    // Un focus posé au clavier (Maj+Tab puis Tab) déclenche :focus-visible, comme pour un visiteur.
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(lien).toBeFocused();
    const contour = await lien.evaluate((a) => {
      const after = getComputedStyle(a, '::after');
      return { style: after.outlineStyle, largeur: after.outlineWidth, position: after.position };
    });
    expect(contour).toEqual({ style: 'solid', largeur: '2px', position: 'absolute' });
    // Le pseudo-élément couvre la carte : son bloc contenant est la carte (position relative), pas le titre.
    await expect(carteDe(page, pilote.title)).toHaveCSS('position', 'relative');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(`/${locale}/offers/${pilote.slug}$`));
  });

  for (const slug of avecPage) {
    const offre = getOffer(locale, slug);

    test(`${locale} · page de l'offre ${slug}`, async ({ page }) => {
      expect(offre).toBeDefined();
      if (!offre) return;
      const response = await page.goto(`/${locale}/offers/${slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page).toHaveTitle(new RegExp(offre.card.title));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(offre.card.title);
      await expect(page.locator('main')).toContainText(offre.card.text);
      await expect(page.getByRole('link', { name: labels.back, exact: true })).toHaveAttribute('href', `/${locale}#offers`);

      for (const titre of [labels.overview, labels.steps, labels.deliverables, labels.proof, labels.prerequisites]) {
        await expect(page.getByRole('heading', { level: 2, name: titre, exact: true })).toBeVisible();
      }
      const etapes = page.locator('#steps');
      for (const etape of offre.page.steps) {
        await expect(etapes.getByRole('heading', { level: 3, name: etape.title, exact: true })).toBeVisible();
      }
      // Les livrables de la page sont ceux de la carte de l'accueil, dans le même ordre.
      await expect(page.locator('#deliverables li h3')).toHaveText(offre.card.deliverables);
      for (const preuve of offre.page.proof) {
        await expect(page.locator('#proof').getByRole('link', { name: preuve.title, exact: true })).toHaveAttribute(
          'href',
          `/${locale}${preuve.href}`,
        );
      }
      await expect(page.locator('#prerequisites li')).toHaveCount(offre.page.prerequisites.length);
      await expect(page.locator('#prerequisites')).toContainText(offre.page.terms ?? labels.terms);

      // Prendre contact : en tête de page et dans l'encadré final, sans quitter la langue de la page.
      const mission = page.getByRole('link', { name: home.offers.cta, exact: true });
      await expect(mission).toHaveCount(2);
      for (const lien of await mission.all()) await expect(lien).toHaveAttribute('href', `/${locale}#contact-mission`);
      const encadre = page.getByRole('complementary', { name: labels.ctaTitle });
      await expect(encadre).toContainText(labels.ctaText);
      await expect(encadre.getByRole('link', { name: home.hero.ctaCall, exact: true })).toHaveAttribute('href', BOOKING_URL);

      // Le sélecteur de langue mène à la même offre dans l'autre langue.
      const autre = locale === 'fr' ? 'en' : 'fr';
      await expect(page.locator(`a[hreflang="${autre}"]`)).toHaveAttribute('href', `/${autre}/offers/${slug}`);
    });

    test(`${locale} · la vidéo de l'offre ${slug} ne se charge qu'au clic, dans la langue de la page`, async ({ page }) => {
      const video = offre?.page.video;
      expect(video).toBeDefined();
      if (!video) return;
      const mp4: string[] = [];
      page.on('request', (request) => {
        const { pathname } = new URL(request.url());
        if (pathname.endsWith('.mp4')) mp4.push(pathname);
      });

      await page.goto(`/${locale}/offers/${slug}`);
      const lire = page.getByRole('button', { name: new RegExp(`^${home.caseStudy.videoPlay}`) });
      await expect(lire).toBeVisible();
      await expect(lire).toContainText(`${video.seconds} s, ${home.caseStudy.videoSilent}`);
      await expect(lire.locator('img')).toHaveAttribute('src', new RegExp(encodeURIComponent(video.poster)));
      // Sous la vidéo : ce qu'elle montre, puis la légende commune aux offres (mise en scène, données fictives).
      const legende = page.locator('figure', { has: lire }).locator('figcaption');
      await expect(legende).toContainText(video.description);
      await expect(legende).toContainText(labels.videoNote);

      await expect(page.locator('video')).toHaveCount(0);
      expect(mp4).toEqual([]);

      await lire.click();
      const lecteur = page.locator('video');
      await expect(lecteur).toHaveAttribute('src', video.src);
      await expect(lecteur).toBeFocused();
      expect(await lecteur.evaluate((v: HTMLVideoElement) => v.muted && v.controls)).toBe(true);
      await expect.poll(() => mp4).toContain(video.src);
    });
  }
}

test('une offre sans page, ou inconnue, renvoie une 404', async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'contrôle HTTP : une seule exécution suffit');
  for (const locale of locales) {
    for (const slug of [...sansPage, 'inconnue']) {
      const response = await request.get(`/${locale}/offers/${slug}`);
      expect(response.status(), `/${locale}/offers/${slug}`).toBe(404);
    }
  }
});
