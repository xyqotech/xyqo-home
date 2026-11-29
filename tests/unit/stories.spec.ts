import { test, expect } from '@playwright/test';
import { projectsFr } from '../../content/projects.fr';
import { projectsEn } from '../../content/projects.en';
import { homeFr } from '../../content/home.fr';
import { homeEn } from '../../content/home.en';
import { projectSlugs, storyIcons, type Project } from '../../content/types';

const WITH_STORY = ['qa360', 'senbimo', 'ytosign', 'contract-reader'] as const;
const both = [projectsFr, projectsEn];

test('chaque réalisation a sa lecture rapide, sauf kalmqa-lab dont la refonte est en cours', () => {
  for (const projects of both) {
    for (const slug of WITH_STORY) expect(projects[slug].story, slug).toBeDefined();
    expect(projects['kalmqa-lab'].story).toBeUndefined();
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
  const rest = (project: Project) => JSON.stringify({ ...project, story: undefined });
  for (const projects of both) {
    for (const slug of WITH_STORY) {
      const numbers = JSON.stringify(projects[slug].story).match(/\d{2,}/g) ?? [];
      for (const n of numbers) expect(rest(projects[slug]), `${slug} : ${n}`).toContain(n);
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
