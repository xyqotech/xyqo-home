import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { getHome, getProjects } from '../../content';
import { CONTACT_EMAIL, LINKEDIN_URL, SITE_URL, cvPath } from '../../content/shared';
import { pdfPageCount, sha256 } from '../../cv/pdf-tools';
import { locales } from '../../lib/i18n';
import { cvHtml } from '../../lib/cv';

/** Le texte tel qu'il doit apparaître dans le HTML du CV. */
const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Le CV est une mise en page du contenu du site : il ne peut pas raconter une autre histoire.
for (const locale of locales) {
  const home = getHome(locale);
  const html = cvHtml(locale);

  test.describe(`CV ${locale}`, () => {
    test("reprend l'en-tête du site : marque, nom, titre, fondateur, promesse", () => {
      expect(html).toContain(`<html lang="${locale}">`);
      expect(html).toContain(`<title>${esc(home.meta.title)}</title>`);
      expect(html).toContain(esc(home.hero.brandLine));
      expect(html).toContain(`<h1>${esc(home.hero.name)}</h1>`);
      expect(html).toContain(esc(`${home.hero.title} — ${home.hero.founder}`));
      expect(html).toContain(esc(home.hero.promise));
    });

    test('reprend tout le parcours, la formation et les certifications', () => {
      const { career } = home;
      for (const entry of [...career.entries, ...career.earlier]) {
        for (const text of [entry.period, entry.role, entry.org, entry.summary]) {
          expect(html, `${entry.org} : ${text}`).toContain(esc(text));
        }
      }
      for (const item of [...career.education.items, ...career.certifications.items]) expect(html).toContain(esc(item));
    });

    test('reprend le résultat chiffré de chaque mission client', () => {
      for (const mission of home.missions.items) {
        for (const text of [mission.company, mission.period, mission.result, mission.resultDetail]) {
          expect(html, `${mission.company} : ${text}`).toContain(esc(text));
        }
      }
    });

    test("présente les piliers d'expertise dans l'ordre du site, l'IA en dernier", () => {
      const { pillars, coach } = home.expertise;
      const positions = pillars.map((pillar) => html.indexOf(`<h3>${esc(pillar.title)}</h3>`));
      expect(positions.every((position) => position >= 0)).toBe(true);
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
      for (const item of [...pillars.flatMap((pillar) => pillar.items), ...coach.items]) expect(html).toContain(esc(item));
    });

    // Deux pages, pas une ligne de plus : le CV liste les produits. Le cas des agents d'IA, qui n'en est pas un, se lit sur le site.
    test('présente les cinq produits avec leur statut et leur page, sans le cas des agents', () => {
      const all = getProjects(locale);
      const products = all.filter((project) => project.slug !== 'agents-playwright');
      expect(products).toHaveLength(5);
      for (const project of products) {
        expect(html).toContain(esc(project.name));
        expect(html).toContain(esc(project.badge.label));
        expect(html).toContain(esc(project.pitch));
        expect(html).toContain(`href="${SITE_URL}/${locale}/projects/${project.slug}"`);
      }
      for (const project of all.filter((candidate) => !products.includes(candidate))) {
        expect(html).not.toContain(esc(project.name));
        expect(html).not.toContain(`/projects/${project.slug}"`);
      }
    });

    test('donne les contacts publics du site, sans téléphone ni adresse personnelle', () => {
      expect(html).toContain(`href="mailto:${CONTACT_EMAIL}"`);
      expect(html).toContain(`href="${LINKEDIN_URL}"`);
      expect(html).toContain(`href="${SITE_URL}/${locale}"`);
      expect(html).not.toMatch(/(?:\+|\b00)(?:33|221)[\s.]?\d/);
      expect(html).not.toMatch(/@gmail\./);
      expect(html).not.toMatch(/AI[ -]Driven/i);
    });

    test('se termine par la signature du site', () => {
      expect(html).toContain(esc(home.footer.tagline));
    });
  });
}

test('le texte du site est échappé dans le HTML du CV', () => {
  const html = cvHtml('fr');
  expect(html).toContain('QA Lead &amp; Coach');
  expect(html).not.toContain('QA Lead & Coach');
});

test('empreinte SHA-256 et nombre de pages : valeurs connues', () => {
  expect(sha256('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  const pdf = Buffer.from('%PDF-1.4\n1 0 obj << /Type /Pages /Count 2 >>\n2 0 obj << /Type /Page >>\n3 0 obj <</Type/Page/Parent 1 0 R>>\n', 'latin1');
  expect(pdfPageCount(pdf)).toBe(2);
});

test('un CV par langue, et le libellé anglais ne renvoie plus vers le français', () => {
  expect(cvPath('fr')).toBe('/cv/bassirou-diop-cv-fr.pdf');
  expect(cvPath('en')).toBe('/cv/bassirou-diop-cv-en.pdf');
  expect(getHome('en').contact.cv).not.toMatch(/french/i);
});

// Les PDF sont générés par « npm run cv:pdf », qui note deux empreintes : celle du HTML et celle du fichier.
test('les PDF publiés correspondent au contenu du site (sinon : relancer « npm run cv:pdf »)', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'cv', 'manifest.json'), 'utf8'));
  for (const locale of locales) {
    const file = fs.readFileSync(path.join(process.cwd(), 'public', cvPath(locale)));
    expect(file.subarray(0, 5).toString('latin1')).toBe('%PDF-');
    expect(manifest[locale].source, `le contenu ${locale} a changé depuis la génération`).toBe(sha256(cvHtml(locale)));
    expect(manifest[locale].pdf, `le fichier ${locale} n'est pas celui qui a été généré`).toBe(sha256(file));
    expect(pdfPageCount(file)).toBe(2);
  }
});
