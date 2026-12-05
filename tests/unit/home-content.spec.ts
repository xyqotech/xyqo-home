import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { homeFr } from '../../content/home.fr';
import { homeEn } from '../../content/home.en';
import { getProjects } from '../../content';
import { clientLogos, recommendations } from '../../content/shared';
import { emptyStrings, shape } from './helpers';

// Le titre choisi le 30/11/2026 : l'expert d'abord ; l'IA vient dans les repères, avec sa date.
const TITLE = 'Lead QA · SDET · QA Architect';

test('FR et EN ont exactement la même structure', () => {
  expect(shape(homeEn)).toEqual(shape(homeFr));
});

test('aucun texte vide', () => {
  expect(emptyStrings(homeFr)).toEqual([]);
  expect(emptyStrings(homeEn)).toEqual([]);
  expect(emptyStrings(recommendations)).toEqual([]);
});

test('le titre est exactement celui choisi, dans les deux langues', () => {
  expect(homeFr.hero.title).toBe(TITLE);
  expect(homeEn.hero.title).toBe(TITLE);
});

// Positionnement du 04/12/2026 : la marque XYQO au-dessus du nom, qui reste le titre principal.
test("la ligne de marque commence par XYQO et finit par l'IA, comme les piliers", () => {
  for (const home of [homeFr, homeEn]) {
    const parts = home.hero.brandLine.split(' · ');
    expect(parts[0]).toBe('XYQO');
    expect(parts).toHaveLength(4);
    const pillars = home.expertise.pillars;
    expect(parts[parts.length - 1]).toBe(pillars[pillars.length - 1].title);
  }
});

test('le fondateur de XYQO est nommé sous le titre', () => {
  expect(homeFr.hero.founder).toBe('fondateur de XYQO');
  expect(homeEn.hero.founder).toBe('founder of XYQO');
});

// « Je vérifie » : une promesse tenue sur un périmètre vérifié, pas une garantie générale.
test('la promesse dit « je vérifie », et la description pour Google commence par elle', () => {
  expect(homeFr.hero.promise).toContain('je vérifie');
  expect(homeEn.hero.promise).toContain('I verify');
  for (const home of [homeFr, homeEn]) {
    expect(JSON.stringify({ hero: home.hero, meta: home.meta })).not.toMatch(/garanti|guarantee/i);
    expect(home.meta.description.startsWith(home.hero.promise)).toBe(true);
  }
});

// Six études de cas depuis le 05/12/2026 : cinq produits, et un cas réel d'agents d'IA sur les tests de l'un d'eux.
test("l'accueil annonce ce qu'il montre : cinq produits et le cas des agents d'IA", () => {
  for (const [locale, home] of [['fr', homeFr], ['en', homeEn]] as const) {
    const names = getProjects(locale).map((project) => project.name.toLowerCase());
    expect(names).toHaveLength(6);
    // La description pour Google nomme chaque étude de cas.
    for (const name of names) expect(home.meta.description.toLowerCase(), name).toContain(name);
    expect(home.meta.description).toMatch(/six (études de cas|case studies)/);
    // Le cas des agents n'est pas un produit : l'introduction ne le compte pas comme tel.
    expect(home.projectsSection.intro).toMatch(/^(Cinq produits|Five products)/);
    expect(home.projectsSection.intro).toMatch(/agents d'IA|AI agents/);
  }
});

// La matrice des tests a une ligne mesurée un autre jour que les autres : sa légende donne les deux dates.
test('la légende de la matrice des tests donne les deux dates de mesure', () => {
  expect(homeFr.testing.caption).toContain('29/11/2026');
  expect(homeFr.testing.caption).toContain('04/12/2026');
  expect(homeEn.testing.caption).toContain('2026-11-29');
  expect(homeEn.testing.caption).toContain('2026-12-04');
});

test("le titre de la page : le nom d'abord, la marque ensuite", () => {
  for (const home of [homeFr, homeEn]) {
    expect(home.meta.title.startsWith(`${home.hero.name} — `)).toBe(true);
    expect(home.meta.title.endsWith(' · XYQO')).toBe(true);
  }
});

// L'image de partage (réseaux sociaux) suit le contenu : ni son titre ni son texte de remplacement ne sont écrits en dur.
test("image de partage : le titre vient du contenu, aucun titre écrit en dur hors du contenu", () => {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full);
    }
  };
  for (const dir of ['app', 'components', 'lib']) walk(path.join(process.cwd(), dir));
  for (const file of files) {
    expect(fs.readFileSync(file, 'utf8'), file).not.toMatch(/Lead[^\n]{0,20}QA[^\n]{0,30}Architect/);
  }
  const image = fs.readFileSync(path.join(process.cwd(), 'app', '[locale]', 'opengraph-image.tsx'), 'utf8');
  expect(image).toContain('{home.hero.title}');
  // L'image n'a qu'un seul texte de remplacement pour les deux langues : le titre de page doit rester le même.
  expect(homeEn.meta.title).toBe(homeFr.meta.title);
});

test('la signature de bas de page porte la marque et la preuve', () => {
  expect(homeFr.footer.tagline).toBe("XYQO — la qualité, preuves à l'appui");
  expect(homeEn.footer.tagline).toBe('XYQO — Quality, backed by proof');
});

// Cinquième pilier ajouté le 02/12/2026. L'IA vient toujours en dernier, comme dans les repères de l'en-tête.
test("l'orchestration d'IA est le dernier pilier, et l'intro annonce le bon nombre de piliers", () => {
  const counts = { fr: ['Zéro', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six'], en: ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'] };
  const fr = homeFr.expertise.pillars;
  const en = homeEn.expertise.pillars;
  expect(fr).toHaveLength(5);
  expect(fr[fr.length - 1].title).toBe("Orchestration d'IA");
  expect(en[en.length - 1].title).toBe('AI orchestration');
  expect(homeFr.expertise.intro.startsWith(`${counts.fr[fr.length]} piliers`)).toBe(true);
  expect(homeEn.expertise.intro.startsWith(`${counts.en[en.length]} pillars`)).toBe(true);
});

test("4 chiffres clés dans l'en-tête, chacun avec une source", () => {
  for (const home of [homeFr, homeEn]) {
    expect(home.hero.metrics).toHaveLength(4);
    for (const metric of home.hero.metrics) expect(metric.source.trim()).not.toBe('');
  }
});

test('aucun numéro de téléphone ni e-mail personnel publié', () => {
  for (const content of [homeFr, homeEn, recommendations]) {
    const json = JSON.stringify(content);
    expect(json).not.toMatch(/\+33/);
    expect(json).not.toMatch(/@gmail\./);
  }
});

test('4 recommandations datées en ISO, en FR ou en EN', () => {
  expect(recommendations).toHaveLength(4);
  for (const r of recommendations) {
    expect(r.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(['fr', 'en']).toContain(r.lang);
  }
});

test('missions clients : mêmes entreprises en FR et en EN, chacune dans le bandeau des logos', () => {
  const companies = (home: typeof homeFr) => home.missions.items.map((mission) => mission.company);
  expect(companies(homeEn)).toEqual(companies(homeFr));
  expect(homeFr.missions.items.length).toBeGreaterThanOrEqual(3);
  const logos = clientLogos.map((logo) => logo.name);
  for (const company of companies(homeFr)) expect(logos, company).toContain(company);
  // Au moins trois missions portent la recommandation de l'entreprise.
  const quoted = companies(homeFr).filter((company) => recommendations.some((r) => r.company === company));
  expect(quoted.length).toBeGreaterThanOrEqual(3);
});

test('missions clients : chaque nombre (deux chiffres ou plus) est déjà publié dans le parcours ou l’en-tête', () => {
  for (const home of [homeFr, homeEn]) {
    const published = JSON.stringify({ hero: home.hero, career: home.career, expertise: home.expertise });
    for (const mission of home.missions.items) {
      const numbers = JSON.stringify(mission).match(/\d[\d\s ,.]*\d|\d{2,}/g) ?? [];
      for (const n of numbers.filter((value) => value.replace(/\D/g, '').length >= 2)) {
        expect(published, `${mission.company} : ${n}`).toContain(n);
      }
    }
  }
});

test("chaque chiffre de l'en-tête est daté (année ou période dans la source)", () => {
  for (const home of [homeFr, homeEn]) {
    for (const metric of home.hero.metrics) expect(metric.source).toMatch(/\b20\d{2}\b/);
  }
});

const MONTHS = {
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

/** « oct. 2022 » ou « Oct 2022 » en nombre de mois, pour comparer deux dates du parcours. */
function monthNumber(lang: keyof typeof MONTHS, date: string): number {
  const [month, year] = date.split(' ');
  const index = MONTHS[lang].indexOf(month);
  expect(index, `mois inconnu dans « ${date} »`).toBeGreaterThan(-1);
  return Number(year) * 12 + index;
}

test('parcours : aucune mission ne commence avant la fin de la précédente', () => {
  for (const [lang, home] of [
    ['fr', homeFr],
    ['en', homeEn],
  ] as const) {
    // La première entrée (fondateur de XYQO) court en parallèle des missions : elle n'est pas comparée.
    const missions = [...home.career.entries.slice(1), ...home.career.earlier];
    const overlaps: string[] = [];
    for (let index = 0; index < missions.length - 1; index++) {
      const [start] = missions[index].period.split(' — ');
      const [, previousEnd] = missions[index + 1].period.split(' — ');
      if (monthNumber(lang, start) < monthNumber(lang, previousEnd)) {
        overlaps.push(`${missions[index].org} commence en ${start}, ${missions[index + 1].org} finit en ${previousEnd}`);
      }
    }
    expect(overlaps, `chevauchements (${lang})`).toEqual([]);
  }
});
