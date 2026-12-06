import { test, expect } from '@playwright/test';
import { formatDuration, formatMonthYear } from '../../lib/format';

// Sur le bouton des vidéos : « 1 min 16 s », insécable pour ne jamais couper entre le nombre et son unité.
test('durée en minutes et secondes, sans coupure possible', () => {
  const nbsp = (text: string) => text.replaceAll(' ', '\u00a0');
  expect(formatDuration(76)).toBe(nbsp('1 min 16 s'));
  expect(formatDuration(165)).toBe(nbsp('2 min 45 s'));
  expect(formatDuration(120)).toBe(nbsp('2 min'));
  expect(formatDuration(37)).toBe(nbsp('37 s'));
});

test('mois et année, selon la langue', () => {
  expect(formatMonthYear('2026-04-08', 'fr')).toBe('avril 2026');
  expect(formatMonthYear('2026-04-08', 'en')).toBe('April 2026');
  expect(formatMonthYear('2020-10-02', 'fr')).toBe('octobre 2020');
});
