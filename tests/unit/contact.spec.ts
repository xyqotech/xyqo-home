import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { homeFr } from '../../content/home.fr';
import { homeEn } from '../../content/home.en';
import { BOOKING_URL, clientLogos } from '../../content/shared';
import { WHATSAPP_PATH, whatsappTarget } from '../../lib/whatsapp';
import robots from '../../app/robots';

test('WhatsApp : seul un lien sans numéro (code QR ou lien court) est accepté', () => {
  expect(whatsappTarget('https://wa.me/qr/ABC123XYZ')).toBe('https://wa.me/qr/ABC123XYZ');
  expect(whatsappTarget('  https://wa.me/message/ABC123  ')).toBe('https://wa.me/message/ABC123');
  for (const refused of [
    undefined,
    '',
    'https://wa.me/221770000000',
    'https://wa.me/+33600000000',
    'https://api.whatsapp.com/send?phone=221770000000',
    'http://wa.me/qr/ABC123',
    'https://wa.me.example.com/qr/ABC123',
    'https://wa.me/qr/ABC123?phone=221770000000',
  ]) {
    expect(whatsappTarget(refused), String(refused)).toBeNull();
  }
});

test('WhatsApp : la redirection est fermée aux robots', () => {
  const rules = [robots().rules].flat();
  expect(rules.flatMap((rule) => [rule.disallow ?? []].flat())).toContain(WHATSAPP_PATH);
});

test('aucun numéro de téléphone ni lien WhatsApp avec numéro dans le code du site', () => {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full);
    }
  };
  for (const dir of ['app', 'components', 'content', 'lib']) walk(path.join(process.cwd(), dir));
  for (const file of files) {
    const code = fs.readFileSync(file, 'utf8');
    expect(code, file).not.toMatch(/wa\.me\/\+?\d/);
    expect(code, file).not.toMatch(/(?:\+|\b00)(?:33|221)[\s.]?\d/);
  }
});

test('bandeau : un logo par entreprise du parcours, fichier présent, nom unique', () => {
  const names = clientLogos.map((logo) => logo.name);
  expect(new Set(names).size).toBe(names.length);
  for (const logo of clientLogos) {
    expect(fs.existsSync(path.join(process.cwd(), 'public', logo.src)), logo.src).toBe(true);
    expect(logo.ratio, logo.name).toBeGreaterThan(0);
    expect(logo.height, logo.name).toBeGreaterThanOrEqual(20);
    expect(logo.height, logo.name).toBeLessThanOrEqual(44);
  }
  for (const home of [homeFr, homeEn]) {
    const orgs = [...home.career.entries, ...home.career.earlier]
      .flatMap((entry) => entry.org.split(' · '))
      .filter((org) => !['XYQO', 'QA360'].includes(org));
    for (const org of orgs) expect(names, org).toContain(org);
  }
  // Believe n'a pas sa ligne : la mission est dans celle de XYQO.
  expect(homeFr.career.entries[0].summary).toContain('Believe');
  expect(names).toContain('Believe');
});

test('offres : aucun prix ni aucune durée, tout part du cahier des charges ou de la fiche de poste', () => {
  for (const home of [homeFr, homeEn]) {
    expect(home.offers.items.length).toBeGreaterThanOrEqual(3);
    for (const offer of home.offers.items) expect(offer.deliverables.length, offer.title).toBeGreaterThanOrEqual(2);
    for (const offer of home.offers.teams.items) expect(offer.deliverables.length, offer.title).toBeGreaterThanOrEqual(2);
    // « Déjà fait » raconte le passé (« en deux mois ») : la règle ne vaut que pour ce qui est proposé.
    const proposed = { ...home.offers, teams: { ...home.offers.teams, proof: '' } };
    expect(JSON.stringify(proposed)).not.toMatch(
      /€|\$|£|\bTJM\b|par jour|per day|\bjours?\b|\bdays?\b|\bsemaines?\b|\bweeks?\b|\bmois\b|\bmonths?\b/i,
    );
  }
  expect(homeFr.offers.terms).toMatch(/cahier des charges/);
  expect(homeFr.offers.terms).toMatch(/fiche de poste/);
  expect(homeEn.offers.terms).toMatch(/specifications/);
  expect(homeEn.offers.terms).toMatch(/job description/);
});

test('rendez-vous : une page de réservation Google Agenda publique, sans adresse e-mail dans le lien', () => {
  expect(BOOKING_URL).toMatch(/^https:\/\/calendar\.google\.com\/calendar\/appointments\/schedules\/[\w-]+$/);
  expect(BOOKING_URL).not.toMatch(/@|\/u\/\d/);
});

test("offres d'équipe : Playwright, IA et k6, et une preuve faite de faits déjà publiés", () => {
  for (const home of [homeFr, homeEn]) {
    const titles = home.offers.teams.items.map((offer) => offer.title).join(' ');
    expect(titles).toMatch(/Playwright/);
    expect(titles).toMatch(/k6/);
    expect(home.offers.teams.items.length).toBe(3);
    const published = JSON.stringify({ career: home.career, expertise: home.expertise });
    for (const company of ['Sonepar', 'Believe', 'Leetchi']) {
      expect(home.offers.teams.proof, company).toContain(company);
      expect(published, company).toContain(company);
    }
    for (const n of home.offers.teams.proof.match(/\d{2,}/g) ?? []) expect(published, n).toContain(n);
  }
});
