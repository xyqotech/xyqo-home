import { test, expect } from '@playwright/test';
import { formatMonthYear } from '../../lib/format';

test('mois et année, selon la langue', () => {
  expect(formatMonthYear('2026-04-08', 'fr')).toBe('avril 2026');
  expect(formatMonthYear('2026-04-08', 'en')).toBe('April 2026');
  expect(formatMonthYear('2020-10-02', 'fr')).toBe('octobre 2020');
});
