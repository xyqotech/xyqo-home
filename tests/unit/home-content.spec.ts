import { test, expect } from '@playwright/test';
import { homeFr } from '../../content/home.fr';
import { homeEn } from '../../content/home.en';
import { recommendations } from '../../content/shared';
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

test("chaque chiffre de l'en-tête est daté (année ou période dans la source)", () => {
  for (const home of [homeFr, homeEn]) {
    for (const metric of home.hero.metrics) expect(metric.source).toMatch(/\b20\d{2}\b/);
  }
});
