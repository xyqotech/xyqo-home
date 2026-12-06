import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { projectsFr } from '../../content/projects.fr';
import { projectsEn } from '../../content/projects.en';
import { homeFr } from '../../content/home.fr';
import { homeEn } from '../../content/home.en';
import { projectSlugs, storyIcons, type Project, type ProjectStory } from '../../content/types';

const WITH_STORY = projectSlugs;
const both = [projectsFr, projectsEn];

test('chaque réalisation a sa lecture rapide', () => {
  for (const projects of both) {
    for (const slug of WITH_STORY) expect(projects[slug].story, slug).toBeDefined();
  }
});

test('des récits courts : 3 à 6 étapes, 2 à 4 choix, 2 à 5 termes, des pictogrammes connus', () => {
  for (const projects of both) {
    for (const slug of WITH_STORY) {
      const story = projects[slug].story!;
      expect(story.steps.length, slug).toBeGreaterThanOrEqual(3);
      expect(story.steps.length, slug).toBeLessThanOrEqual(6);
      expect(story.decisions.length, slug).toBeGreaterThanOrEqual(2);
      expect(story.decisions.length, slug).toBeLessThanOrEqual(4);
      expect(story.glossary.length, slug).toBeGreaterThanOrEqual(2);
      expect(story.glossary.length, slug).toBeLessThanOrEqual(5);
      expect(story.recruiter.length, slug).toBeGreaterThanOrEqual(2);
      expect(story.client.length, slug).toBeGreaterThanOrEqual(1);
      for (const step of story.steps) expect(storyIcons, `${slug} : ${step.title}`).toContain(step.icon);
      expect(new Set(story.steps.map((s) => s.title)).size, slug).toBe(story.steps.length);
    }
  }
});

test('mêmes pictogrammes, dans le même ordre, en FR et en EN', () => {
  for (const slug of WITH_STORY) {
    expect(projectsEn[slug].story!.steps.map((s) => s.icon)).toEqual(projectsFr[slug].story!.steps.map((s) => s.icon));
  }
});

test("aucune adresse web ni e-mail dans les récits : les liens restent dans l'en-tête de l'étude de cas", () => {
  for (const projects of both) {
    for (const slug of WITH_STORY) {
      const json = JSON.stringify(projects[slug].story);
      expect(json, slug).not.toMatch(/https?:\/\//);
      expect(json, slug).not.toMatch(/[\w.+-]+@[\w-]+\.\w+/);
    }
  }
});

test("chaque nombre d'un récit (deux chiffres ou plus) figure déjà dans la fiche du produit", () => {
  // La fiche sans son récit ni son schéma : un nombre ne peut pas se justifier par un autre texte de vulgarisation.
  const rest = (project: Project) => JSON.stringify({ ...project, story: undefined, flow: undefined });
  // Le texte qu'on lit, descriptions des captures comprises ; pas leurs dimensions en pixels.
  const prose = (story: ProjectStory) =>
    JSON.stringify({
      ...story,
      steps: story.steps.map((step) => ({ title: step.title, text: step.text, alt: step.shot?.alt })),
    });
  for (const projects of both) {
    for (const slug of WITH_STORY) {
      const numbers = prose(projects[slug].story!).match(/\d{2,}/g) ?? [];
      for (const n of numbers) expect(rest(projects[slug]), `${slug} : ${n}`).toContain(n);
    }
  }
});

/** Largeur et hauteur d'un WebP, lues dans son en-tête (VP8, VP8L ou VP8X). */
function webpSize(file: string): { width: number; height: number } {
  const b = readFileSync(file);
  expect(b.toString('ascii', 0, 4) + b.toString('ascii', 8, 12), file).toBe('RIFFWEBP');
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  if (chunk === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
}

test('chaque capture existe, en WebP, aux dimensions déclarées', () => {
  for (const projects of both) {
    for (const slug of WITH_STORY) {
      for (const { shot } of projects[slug].story!.steps) {
        if (!shot) continue;
        expect(shot.src, slug).toMatch(new RegExp(`^/projects/${slug}/etapes/[a-z-]+\\.webp$`));
        const file = path.join(process.cwd(), 'public', shot.src);
        expect(existsSync(file), shot.src).toBe(true);
        expect(webpSize(file), shot.src).toEqual({ width: shot.width, height: shot.height });
      }
    }
  }
});

test('mêmes captures aux mêmes étapes en FR et en EN, avec une description traduite', () => {
  for (const slug of WITH_STORY) {
    const fr = projectsFr[slug].story!.steps;
    const en = projectsEn[slug].story!.steps;
    expect(en.map((s) => s.shot?.src), slug).toEqual(fr.map((s) => s.shot?.src));
    for (const [i, step] of fr.entries()) {
      if (!step.shot) continue;
      expect(step.shot.alt.length, `${slug} : ${step.title}`).toBeGreaterThan(30);
      expect(en[i].shot!.alt, `${slug} : ${step.title}`).not.toBe(step.shot.alt);
    }
  }
});

test('le fil rouge relie des réalisations existantes, et les récits le racontent de la même façon', () => {
  for (const [home, projects] of [
    [homeFr, projectsFr],
    [homeEn, projectsEn],
  ] as const) {
    const { nodes, links } = home.projectsSection.ecosystem;
    expect(links.length).toBe(nodes.length - 1);
    for (const node of nodes) expect(projectSlugs).toContain(node.slug);
    expect(projects.senbimo.story!.context).toContain('Ytosign');
    expect(projects.ytosign.story!.context).toContain('SenBimo');
    expect(projects.ytosign.story!.context).toContain('kalmqa-lab');
  }
  const slugs = (home: typeof homeFr) => home.projectsSection.ecosystem.nodes.map((node) => node.slug);
  expect(slugs(homeEn)).toEqual(slugs(homeFr));
});

/** Durée d'un MP4 en secondes, lue dans sa boîte « mvhd » (en tête de fichier grâce à faststart). */
function mp4Seconds(file: string): number {
  const head = readFileSync(file).subarray(0, 1 << 20);
  const at = head.indexOf('mvhd');
  expect(at, `${file} : boîte mvhd en tête de fichier (faststart)`).toBeGreaterThan(0);
  const version = head[at + 4];
  // Version 0 : dates sur 4 octets ; version 1 : sur 8 octets. Puis l'échelle de temps et la durée.
  const timescale = head.readUInt32BE(at + (version === 1 ? 24 : 16));
  const duration = version === 1 ? Number(head.readBigUInt64BE(at + 28)) : head.readUInt32BE(at + 20);
  return duration / timescale;
}

// Les vidéos du fil rouge : le même fichier sert au site et à LinkedIn, sans réencodage, d'où une limite plus haute
// que les 4 Mo des études de cas. Le MP4 n'est chargé qu'au clic : la page n'en pâtit pas.
test('fil rouge : la démo et la visite technique, une par langue, présentes et annoncées à leur vraie durée', () => {
  const names = ['demo', 'technical'];
  for (const [locale, home] of [
    ['fr', homeFr],
    ['en', homeEn],
  ] as const) {
    const { items } = home.projectsSection.ecosystem.videos;
    expect(items.map(({ video }) => video.src)).toEqual(names.map((name) => `/ecosystem/${name}-${locale}.mp4`));
    for (const { video } of items) {
      expect(video.poster).toBe(video.src.replace(/\.mp4$/, '.webp'));
      expect(video.description.length, video.src).toBeGreaterThan(150);
      const mp4 = path.join('public', video.src);
      expect(statSync(mp4).size, video.src).toBeLessThan(20 * 1024 * 1024);
      expect(statSync(path.join('public', video.poster)).size, video.poster).toBeLessThan(150 * 1024);
      // La durée du bouton est celle qu'affichent les lecteurs : les secondes entières, arrondies vers le bas.
      expect(video.seconds, video.src).toBe(Math.floor(mp4Seconds(mp4)));
      expect([video.width, video.height], video.src).toEqual([1920, 1080]);
    }
  }
});
