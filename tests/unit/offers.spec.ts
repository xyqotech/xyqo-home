import { statSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from '@playwright/test';
import { getHome, getOffer, getProjects, offerPageSlugs } from '../../content';
import { homeFr } from '../../content/home.fr';
import { homeEn } from '../../content/home.en';
import { offersFr } from '../../content/offers.fr';
import { offersEn } from '../../content/offers.en';
import { offerSlugs, projectSlugs } from '../../content/types';
import { locales } from '../../lib/i18n';
import { emptyStrings, shape } from './helpers';

const NBSP = '\u00a0';
const NNBSP = '\u202f';

/** Toutes les chaînes d'un contenu, avec leur chemin. */
function strings(value: unknown, path = '$'): [string, string][] {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => strings(item, `${path}[${i}]`));
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, v]) => strings(v, `${path}.${key}`));
  }
  return [];
}

/** Les écarts à la typographie française demandée pour le site. */
function typographyErrors(text: string): string[] {
  const errors: string[] = [];
  if (/[^\u00a0]:/.test(text)) errors.push('espace insécable (U+00A0) attendue avant « : »');
  if (/«(?!\u00a0)/.test(text) || /(?<!\u00a0)»/.test(text)) errors.push('espaces insécables (U+00A0) attendues dans « »');
  if (/[^\u202f]\?/.test(text)) errors.push('espace fine insécable (U+202F) attendue avant « ? »');
  if (/\d \d{3}\b/.test(text)) errors.push('milliers séparés par une espace ordinaire : le nombre peut être coupé');
  if (/\d %/.test(text)) errors.push('espace ordinaire avant « % »');
  return errors;
}

test('chaque carte des offres a un identifiant unique, dans le même ordre en FR et en EN', () => {
  for (const home of [homeFr, homeEn]) {
    const slugs = [...home.offers.items, ...home.offers.teams.items].map((offer) => offer.slug);
    expect(slugs, home.locale).toEqual([...offerSlugs]);
  }
});

test('les 7 offres ont leur page, dans les deux langues', () => {
  expect(offerPageSlugs()).toEqual([...offerSlugs]);
  // Une page n'existe que si elle existe dans les deux langues.
  expect(Object.keys(offersFr).sort()).toEqual(Object.keys(offersEn).sort());
  expect([...offerPageSlugs()].sort()).toEqual(Object.keys(offersFr).sort());
});

test("une page d'offre a la même forme en FR et en EN, sans texte vide", () => {
  for (const slug of offerPageSlugs()) {
    expect(shape(offersFr[slug]), slug).toEqual(shape(offersEn[slug]));
    expect(emptyStrings(offersFr[slug]), slug).toEqual([]);
    expect(emptyStrings(offersEn[slug]), slug).toEqual([]);
    expect(offersFr[slug]?.steps.map((step) => step.icon), slug).toEqual(offersEn[slug]?.steps.map((step) => step.icon));
  }
  expect(shape(homeFr.offerPage)).toEqual(shape(homeEn.offerPage));
});

test('la page reprend la carte : même titre, même accroche, mêmes livrables dans le même ordre', () => {
  for (const locale of locales) {
    for (const slug of offerPageSlugs()) {
      const offer = getOffer(locale, slug);
      expect(offer, `${locale} ${slug}`).toBeDefined();
      if (!offer) continue;
      expect(offer.page.deliverables.map((d) => d.title)).toEqual(offer.card.deliverables);
      expect(offer.page.steps.length, slug).toBeGreaterThanOrEqual(3);
      expect(offer.page.proof.length, slug).toBeGreaterThanOrEqual(1);
      expect(offer.page.prerequisites.length, slug).toBeGreaterThanOrEqual(1);
    }
  }
  expect(getOffer('fr', 'quality-audit')?.family).toBe('product');
});

test('typographie française : espaces insécables avant « : », dans « », fines avant « ? », milliers insécables', () => {
  const contents = { offersFr, offerPage: homeFr.offerPage, more: homeFr.offers.more };
  const errors = strings(contents).flatMap(([path, text]) => typographyErrors(text).map((e) => `${path} : ${e}`));
  expect(errors).toEqual([]);
  // Le contrôle se contrôle : il refuse un texte mal composé et accepte le même texte bien composé.
  expect(typographyErrors('Avant : « non » ? 1 247 tests, −40 %')).toHaveLength(5);
  expect(typographyErrors(`Avant${NBSP}: «${NBSP}oui${NBSP}»${NNBSP}? 1${NNBSP}247 tests, −40${NBSP}%`)).toEqual([]);
});

test('« Déjà fait » ne cite que des chiffres déjà publiés, avec des liens internes valides', () => {
  for (const locale of locales) {
    const home = getHome(locale);
    // Publié : l'accueil (missions, parcours, méthode…) et les pages de projets, dans la même langue.
    const published = JSON.stringify([home, getProjects(locale)]);
    for (const slug of offerPageSlugs()) {
      for (const proof of getOffer(locale, slug)?.page.proof ?? []) {
        for (const n of proof.text.match(/\d+/g) ?? []) {
          expect(published, `${locale} ${slug} ${proof.title} : ${n}`).toContain(n);
        }
        expect(proof.href, proof.title).toMatch(new RegExp(`^(#[a-z-]+|/projects/(${projectSlugs.join('|')}))$`));
      }
    }
  }
});

test("confidentialité : ni téléphone, ni e-mail, ni lien externe dans les pages d'offres", () => {
  for (const [path, text] of strings({ offersFr, offersEn })) {
    expect(text, path).not.toMatch(/\+?\d[\d .\u00a0\u202f]{8,}\d/);
    expect(text, path).not.toMatch(/@/);
    expect(text, path).not.toMatch(/https?:|github\.com/);
  }
});

test('vidéos des offres : fichiers légers, durée annoncée, une version par langue', () => {
  for (const slug of offerPageSlugs()) {
    const fr = offersFr[slug]?.video;
    const en = offersEn[slug]?.video;
    expect(fr, slug).toBeDefined();
    expect(en, slug).toBeDefined();
    expect(fr?.seconds, slug).toBe(en?.seconds);
    for (const [locale, video] of [
      ['fr', fr],
      ['en', en],
    ] as const) {
      if (!video) continue;
      expect(video.description, slug).toContain(locale === 'fr' ? `${video.seconds} secondes` : `${video.seconds} seconds`);
      expect(video.src, slug).toBe(`/offers/${slug}/video-${locale}.mp4`);
      expect(video.poster, slug).toBe(`/offers/${slug}/video-${locale}.webp`);
      expect(video.description.length, slug).toBeGreaterThan(80);
      expect(statSync(join('public', video.src)).size, video.src).toBeLessThan(4 * 1024 * 1024);
      expect(statSync(join('public', video.poster)).size, video.poster).toBeLessThan(150 * 1024);
    }
  }
});

test('durée et tarif : seule la page Lead QA parle de recrutement', () => {
  for (const [home, pages, recrutement] of [
    [homeFr, offersFr, /recrutement|fiche de poste/],
    [homeEn, offersEn, /hire|job description/],
  ] as const) {
    expect(home.offerPage.terms, home.locale).not.toMatch(recrutement);
    expect(home.offers.terms, home.locale).toMatch(recrutement);
    for (const [slug, page] of Object.entries(pages)) {
      if (slug !== 'lead-qa') expect(page?.terms, `${home.locale} ${slug}`).toBeUndefined();
    }
  }
});

test("la légende des vidéos d'offres dit que c'est une mise en scène", () => {
  expect(homeFr.offerPage.videoNote).toBe(`Mise en scène${NBSP}: interface et données fictives.`);
  expect(homeEn.offerPage.videoNote).toBe('Staged: fictional interface and data.');
});
