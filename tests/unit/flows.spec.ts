import { test, expect } from '@playwright/test';
import { projectsFr } from '../../content/projects.fr';
import { projectsEn } from '../../content/projects.en';
import { flowLayouts, methodLayout } from '../../content/flow-layouts';
import { homeFr } from '../../content/home.fr';
import { homeEn } from '../../content/home.en';
import { projectSlugs, type ArchitectureFlow, type Project } from '../../content/types';

const both = [projectsFr, projectsEn];

test('chaque réalisation a son schéma animé, sur la même géométrie en français et en anglais', () => {
  for (const slug of projectSlugs) {
    expect(projectsFr[slug].flow, slug).toBeDefined();
    expect(projectsEn[slug].flow, slug).toBeDefined();
    expect(projectsFr[slug].flow!.layout, slug).toBe(flowLayouts[slug]);
    expect(projectsEn[slug].flow!.layout, slug).toBe(flowLayouts[slug]);
  }
});

test('les textes suivent la géométrie : mêmes blocs, mêmes parcours, mêmes étapes', () => {
  for (const projects of both) {
    for (const slug of projectSlugs) {
      const { layout, text } = projects[slug].flow!;
      const ids = layout.boxes.map((box) => box.id);
      expect(new Set(ids).size, `${slug} : blocs en double`).toBe(ids.length);
      expect(Object.keys(text.nodes).sort(), slug).toEqual([...ids].sort());
      expect(text.scenarios.length, slug).toBe(layout.scenarios.length);
      expect(layout.scenarios.length, slug).toBeGreaterThanOrEqual(3);
      expect(layout.scenarios.length, slug).toBeLessThanOrEqual(4);
      layout.scenarios.forEach((scenario, s) => {
        const where = `${slug} · ${scenario.id}`;
        const scenarioText = text.scenarios[s];
        expect(scenarioText.steps.length, where).toBe(scenario.steps.length);
        expect(scenario.steps.length, where).toBeGreaterThanOrEqual(4);
        expect(scenario.steps.length, where).toBeLessThanOrEqual(8);
        expect(scenarioText.steps[0].token, `${where} : l'objet doit être nommé dès l'étape 1`).toBeTruthy();
        expect(scenario.steps[0].state, where).toBe(0);
        let highest = 0;
        scenario.steps.forEach((step, k) => {
          for (const id of [step.at, ...(step.also ?? [])]) expect(ids, `${where} étape ${k + 1}`).toContain(id);
          highest = Math.max(highest, step.state ?? 0);
        });
        expect(scenarioText.states.length, `${where} : un libellé par état`).toBe(highest + 1);
      });
    }
  }
});

test('tout tient dans le cadre : blocs, chemins et arrêts de l’objet', () => {
  for (const slug of projectSlugs) {
    const layout = flowLayouts[slug];
    const inside = ([x, y]: readonly [number, number], label: string) => {
      expect(x, label).toBeGreaterThanOrEqual(0);
      expect(x, label).toBeLessThanOrEqual(680);
      expect(y, label).toBeGreaterThanOrEqual(0);
      expect(y, label).toBeLessThanOrEqual(layout.height);
    };
    for (const box of layout.boxes) {
      inside([box.x, box.y], `${slug} · ${box.id}`);
      inside([box.x + box.w, box.y + box.h], `${slug} · ${box.id}`);
    }
    for (const scenario of layout.scenarios) {
      inside(scenario.birth, `${slug} · ${scenario.id}`);
      scenario.steps.forEach((step, k) => step.via.forEach((p) => inside(p, `${slug} · ${scenario.id} ${k + 1}`)));
    }
  }
});

test('les libellés tiennent dans leurs cases et sur l’objet qui circule', () => {
  for (const projects of both) {
    for (const slug of projectSlugs) {
      const { layout, text } = projects[slug].flow!;
      for (const box of layout.boxes) {
        const node = text.nodes[box.id];
        // Largeurs moyennes d'un caractère : 8,2 en 14 gras, 6,4 en 12 ; 12 de marge.
        expect(node.title.length * 8.2, `${slug} · ${node.title}`).toBeLessThanOrEqual(box.w - 12);
        expect(node.subtitle.length * 6.4, `${slug} · ${node.subtitle}`).toBeLessThanOrEqual(box.w - 12);
      }
      for (const scenario of text.scenarios) {
        for (const step of scenario.steps) if (step.token) expect(step.token.length, step.token).toBeLessThanOrEqual(12);
        for (const state of scenario.states) expect(state.length, state).toBeLessThanOrEqual(22);
      }
    }
  }
});

test("chaque nombre d'un schéma (deux chiffres ou plus) figure déjà dans la fiche du produit", () => {
  const rest = (project: Project) => JSON.stringify({ ...project, story: undefined, flow: undefined });
  const prose = ({ text }: ArchitectureFlow) => JSON.stringify(text);
  for (const projects of both) {
    for (const slug of projectSlugs) {
      const numbers = prose(projects[slug].flow!).match(/\d{2,}/g) ?? [];
      for (const n of numbers) expect(rest(projects[slug]), `${slug} : ${n}`).toContain(n);
    }
  }
});

test("la méthode de l'accueil : même géométrie en FR et en EN, textes alignés, tout dans le cadre", () => {
  for (const home of [homeFr, homeEn]) {
    const { layout, text } = home.method.flow;
    expect(layout).toBe(methodLayout);
    const ids = layout.boxes.map((box) => box.id);
    expect(Object.keys(text.nodes).sort()).toEqual([...ids].sort());
    expect(text.scenarios.length).toBe(layout.scenarios.length);
    layout.scenarios.forEach((scenario, s) => {
      const scenarioText = text.scenarios[s];
      expect(scenarioText.steps.length, scenario.id).toBe(scenario.steps.length);
      expect(scenarioText.steps[0].token, scenario.id).toBeTruthy();
      let highest = 0;
      scenario.steps.forEach((step) => {
        for (const id of [step.at, ...(step.also ?? [])]) expect(ids).toContain(id);
        highest = Math.max(highest, step.state ?? 0);
        for (const [x, y] of step.via) {
          expect(x).toBeGreaterThanOrEqual(0);
          expect(x).toBeLessThanOrEqual(680);
          expect(y).toBeGreaterThanOrEqual(0);
          expect(y).toBeLessThanOrEqual(layout.height);
        }
      });
      expect(scenarioText.states.length, scenario.id).toBe(highest + 1);
      for (const step of scenarioText.steps) if (step.token) expect(step.token.length).toBeLessThanOrEqual(12);
    });
    for (const box of layout.boxes) {
      const node = text.nodes[box.id];
      expect(node.title.length * 8.2, node.title).toBeLessThanOrEqual(box.w - 12);
      expect(node.subtitle.length * 6.4, node.subtitle).toBeLessThanOrEqual(box.w - 12);
    }
  }
});

test("chaque nombre de la méthode figure déjà ailleurs sur le site : en-tête, parcours ou fiches", () => {
  for (const [home, projects] of [
    [homeFr, projectsFr],
    [homeEn, projectsEn],
  ] as const) {
    const rest = JSON.stringify({ ...home, method: undefined }) + JSON.stringify(projects);
    const numbers = JSON.stringify(home.method.flow.text).match(/\d{2,}/g) ?? [];
    for (const n of numbers) expect(rest, n).toContain(n);
  }
});

test("l'en-tête met l'expert d'abord : l'orchestration d'IA est le dernier repère, avec sa date", () => {
  for (const home of [homeFr, homeEn]) {
    expect(home.hero.traits).toHaveLength(4);
    expect(home.hero.traits.at(-1)!.detail).toMatch(/2023/);
  }
});

test("janvier 2023 date l'usage de l'IA, pas l'orchestration d'agents", () => {
  const dated = { fr: /janvier 2023/g, en: /January 2023/g };
  // « Agents d'IA au quotidien depuis janvier 2023 » ne doit pas passer : le motif exige « l'IA », pas « d'IA ».
  const usage = { fr: /l'IA au quotidien depuis janvier 2023/gi, en: /AI (in daily use|daily) since January 2023/g };
  for (const [locale, home] of [
    ['fr', homeFr],
    ['en', homeEn],
  ] as const) {
    const text = JSON.stringify(home);
    const mentions = text.match(dated[locale]) ?? [];
    expect(mentions.length, locale).toBeGreaterThan(0);
    expect(text.match(usage[locale]) ?? [], locale).toHaveLength(mentions.length);
  }
});
