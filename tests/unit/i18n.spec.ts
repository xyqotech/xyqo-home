import { test, expect } from '@playwright/test';
import { isLocale, pickLocale, switchLocalePath } from '../../lib/i18n';

test.describe('pickLocale', () => {
  const cases: [string | null, 'fr' | 'en'][] = [
    [null, 'fr'],
    ['', 'fr'],
    ['fr-FR,fr;q=0.9,en;q=0.8', 'fr'],
    ['en-US,en;q=0.9,fr;q=0.8', 'en'],
    ['de-DE,de;q=0.9', 'fr'],
    ['de-DE,en;q=0.5', 'en'],
    ['fr;q=0.4,en;q=0.6', 'en'],
    ['en;q=0,fr', 'fr'],
    ['*', 'fr'],
  ];
  for (const [header, expected] of cases) {
    test(`${JSON.stringify(header)} → ${expected}`, () => {
      expect(pickLocale(header)).toBe(expected);
    });
  }
});

test.describe('switchLocalePath', () => {
  test('remplace le segment de langue et garde le reste', () => {
    expect(switchLocalePath('/fr/projects/ytosign', 'en')).toBe('/en/projects/ytosign');
    expect(switchLocalePath('/en', 'fr')).toBe('/fr');
  });
  test("renvoie l'accueil de la langue cible pour un chemin sans langue", () => {
    expect(switchLocalePath('/contract-reader', 'en')).toBe('/en');
    expect(switchLocalePath('/', 'en')).toBe('/en');
  });
});

test('isLocale', () => {
  expect(isLocale('fr')).toBe(true);
  expect(isLocale('en')).toBe(true);
  expect(isLocale('de')).toBe(false);
});
