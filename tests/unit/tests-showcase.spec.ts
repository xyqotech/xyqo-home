import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { homeFr } from '../../content/home.fr';
import { homeEn } from '../../content/home.en';
import { projectsFr } from '../../content/projects.fr';
import { projectsEn } from '../../content/projects.en';
import { projectSlugs, type CodeExcerpt } from '../../content/types';

const homes = [homeFr, homeEn];
const UNTESTED = ['kalmqa-lab', 'contract-reader'] as const;
const TESTED = projectSlugs.filter((slug) => !(UNTESTED as readonly string[]).includes(slug));

/** Nombres d'au moins deux chiffres : « 7 » de Pixel 7 n'est pas un chiffre de couverture. */
function numbers(text: string): string[] {
  return text.match(/\d{2,}/g) ?? [];
}

test('chaque chiffre de la matrice se retrouve dans la fiche du projet', () => {
  for (const projects of [projectsFr, projectsEn]) {
    for (const slug of projectSlugs) {
      const project = projects[slug];
      const source = JSON.stringify([project.proof, project.quality]);
      for (const n of numbers(Object.values(project.tests).join(' '))) {
        expect(source, `${slug} : ${n}`).toMatch(new RegExp(`\\b${n}\\b`));
      }
    }
  }
});

test('les produits sans tests automatisés le disent, sans extrait', () => {
  for (const [projects, none] of [
    [projectsFr, 'Aucun'],
    [projectsEn, 'None'],
  ] as const) {
    for (const slug of UNTESTED) {
      expect(projects[slug].tests.unit).toBe(none);
      expect(projects[slug].tests.e2e).toBe(none);
      expect(projects[slug].excerpt).toBeUndefined();
    }
  }
});

test('un extrait de test par produit testé, même code en FR et en EN', () => {
  for (const slug of TESTED) {
    const fr = projectsFr[slug].excerpt;
    const en = projectsEn[slug].excerpt;
    expect(fr, slug).toBeDefined();
    expect(en?.file).toBe(fr?.file);
    expect(en?.code).toBe(fr?.code);
    expect(fr!.code.split('\n').length, slug).toBeLessThanOrEqual(25);
  }
});

test('les extraits ne contiennent ni URL, ni e-mail, ni secret', () => {
  const excerpts: CodeExcerpt[] = [
    ...TESTED.map((slug) => projectsFr[slug].excerpt!),
    homeFr.testing.site.excerpt,
  ];
  for (const { file, code } of excerpts) {
    expect(code, file).not.toMatch(/https?:\/\//);
    expect(code, file).not.toMatch(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i);
    expect(code, file).not.toMatch(/(api[_-]?key|secret|password|token)\s*[:=]\s*['"`][^'"`]+/i);
  }
});

test("l'extrait de ce site est copié tel quel de son propre test", () => {
  for (const home of homes) {
    const { file, code } = home.testing.site.excerpt;
    expect(fs.readFileSync(path.join(process.cwd(), file), 'utf8')).toContain(code);
  }
});

test('les nombres de specs annoncés pour ce site sont ceux du dépôt', () => {
  const count = (dir: string) =>
    fs.readdirSync(path.join(process.cwd(), 'tests', dir)).filter((name) => name.endsWith('.spec.ts')).length;
  for (const home of homes) {
    expect(home.testing.site.coverage.unit).toMatch(new RegExp(`^${count('unit')}\\b`));
    expect(home.testing.site.coverage.e2e).toMatch(new RegExp(`^${count('e2e')}\\b`));
  }
});
