import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { cvPath } from '../content/shared';
import { cvHtml } from '../lib/cv';
import { locales } from '../lib/i18n';
import { pdfPageCount, sha256 } from './pdf-tools';

// Lancé par « npm run cv:pdf » : met en page le contenu du site et écrit un PDF par langue dans public/cv.
// Le test unitaire tests/unit/cv.spec.ts relit ensuite les empreintes notées ici.
test('générer les CV PDF et noter leurs empreintes', async ({ page }) => {
  const manifest: Record<string, { source: string; pdf: string }> = {};
  await page.emulateMedia({ media: 'print' });
  for (const locale of locales) {
    const html = cvHtml(locale);
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    // Chaque page a une hauteur fixe : un contenu trop long y serait coupé sans bruit.
    const overflow = await page
      .locator('.page')
      .evaluateAll((pages) => pages.map((element) => Math.max(0, element.scrollHeight - element.clientHeight - 1)));
    expect(overflow, `pixels qui dépassent, page par page (${locale})`).toEqual([0, 0]);
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
    expect(pdfPageCount(pdf), `pages (${locale})`).toBe(2);
    fs.writeFileSync(path.join(process.cwd(), 'public', cvPath(locale)), pdf);
    manifest[locale] = { source: sha256(html), pdf: sha256(pdf) };
  }
  fs.writeFileSync(path.join(process.cwd(), 'cv', 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
});
