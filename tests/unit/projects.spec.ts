import { test, expect } from '@playwright/test';
import { statSync } from 'node:fs';
import { join } from 'node:path';
import { projectsFr } from '../../content/projects.fr';
import { projectsEn } from '../../content/projects.en';
import { projectSlugs } from '../../content/types';
import { emptyStrings, shape } from './helpers';

const PRIVATE = ['qa360', 'senbimo', 'ytosign', 'contract-reader'] as const;
const both = [projectsFr, projectsEn];

test('FR et EN décrivent les projets avec la même structure', () => {
  expect(shape(projectsEn)).toEqual(shape(projectsFr));
});

test('aucun texte vide', () => {
  for (const projects of both) expect(emptyStrings(projects)).toEqual([]);
});

test('ordre canonique et slugs cohérents', () => {
  for (const projects of both) {
    expect(Object.keys(projects)).toEqual([...projectSlugs]);
    for (const slug of projectSlugs) expect(projects[slug].slug).toBe(slug);
  }
});

test('même visibilité de dépôt dans les deux langues', () => {
  for (const slug of projectSlugs) {
    expect(projectsEn[slug].repo.visibility).toBe(projectsFr[slug].repo.visibility);
    expect(projectsEn[slug].repo.url).toBe(projectsFr[slug].repo.url);
  }
});

test('dépôts privés : ni lien GitHub, ni « open source »', () => {
  for (const projects of both) {
    for (const slug of PRIVATE) {
      const project = projects[slug];
      expect(project.repo.visibility).toBe('private');
      expect(project.repo.url).toBeUndefined();
      expect(project.links.map((l) => l.href).join(' ')).not.toContain('github.com');
      expect(JSON.stringify(project).toLowerCase()).not.toMatch(/open[ -]?source/);
    }
  }
});

test('kalmqa-lab est public et pointe vers son dépôt', () => {
  for (const projects of both) {
    const lab = projects['kalmqa-lab'];
    expect(lab.repo.visibility).toBe('public');
    expect(lab.repo.url).toBe('https://github.com/xyqotech/kalmqa-lab');
  }
});

test('kalmqa-lab affiche sa licence MIT', () => {
  expect(projectsFr['kalmqa-lab'].repo.license).toBe('Licence MIT');
  expect(projectsEn['kalmqa-lab'].repo.license).toBe('MIT license');
});

// Ytosign est un service en ligne au code fermé : ni licence libre, ni installation chez soi, ni dépôt ouvert au public.
test('Ytosign : licence propriétaire, jamais présenté comme auto-hébergeable', () => {
  expect(projectsFr.ytosign.repo.license).toBe('Licence propriétaire');
  expect(projectsEn.ytosign.repo.license).toBe('Proprietary license');
  for (const projects of both) {
    // Fiche, histoire et parcours compris.
    const text = JSON.stringify(projects.ytosign).toLowerCase();
    expect(text).not.toMatch(
      /apache|auto-h[ée]berg|self-host|votre serveur|your server|chez (vous|soi)|d[ée]p[ôo]t au public|repository public/,
    );
  }
});

test('Contract Reader : aucun lien de démo tant que le back-end est suspendu', () => {
  for (const projects of both) {
    const reader = projects['contract-reader'];
    expect(reader.links).toEqual([]);
    expect(reader.badge.tone).toBe('warn');
  }
});

test('aucun numéro de téléphone ni e-mail personnel', () => {
  for (const projects of both) {
    const json = JSON.stringify(projects);
    expect(json).not.toMatch(/\+33/);
    expect(json).not.toMatch(/@gmail\./);
  }
});

test('Contract Reader précise que seul son back-end est privé', () => {
  expect(projectsFr['contract-reader'].repo.license).toMatch(/back-end privé/i);
  expect(projectsEn['contract-reader'].repo.license).toMatch(/private back end/i);
});

// Une vidéo par langue, légère : la page reste rapide (Lighthouse ≥ 0,9) et le MP4 n'est chargé qu'au clic.
test('vidéos : une par langue, présentes dans public/ et de moins de 4 Mo', () => {
  for (const [locale, projects] of [['fr', projectsFr], ['en', projectsEn]] as const) {
    for (const project of Object.values(projects)) {
      if (!project.video) continue;
      const { src, poster, description, seconds } = project.video;
      // La durée annoncée sur le bouton est celle que dit le texte sous la vidéo.
      expect(description, project.slug).toContain(locale === 'fr' ? `${seconds} secondes` : `${seconds} seconds`);
      expect(src, project.slug).toMatch(new RegExp(`-${locale}\\.mp4$`));
      expect(poster, project.slug).toMatch(new RegExp(`-${locale}\\.webp$`));
      expect(description.length, project.slug).toBeGreaterThan(80);
      expect(statSync(join('public', src)).size, src).toBeLessThan(4 * 1024 * 1024);
      expect(statSync(join('public', poster)).size, poster).toBeLessThan(150 * 1024);
    }
  }
  expect(projectsFr.ytosign.video).toBeDefined();
  expect(projectsFr['kalmqa-lab'].video).toBeDefined();
  expect(projectsFr.qa360.video).toBeDefined();
  expect(projectsFr.senbimo.video).toBeDefined();
  // Les deux versions d'une même vidéo ont la même durée.
  for (const slug of projectSlugs) expect(projectsFr[slug].video?.seconds, slug).toBe(projectsEn[slug].video?.seconds);
});
