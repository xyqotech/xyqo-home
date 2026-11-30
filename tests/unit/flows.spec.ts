import { test, expect } from '@playwright/test';
import { projectsFr } from '../../content/projects.fr';
import { projectsEn } from '../../content/projects.en';
import { flowLayouts } from '../../content/flow-layouts';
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
