import type { Locale } from '../lib/i18n';
import type { HomeContent, Project, ProjectSlug } from './types';
import { projectSlugs } from './types';
import { homeFr } from './home.fr';
import { homeEn } from './home.en';
import { projectsFr } from './projects.fr';
import { projectsEn } from './projects.en';

const home: Record<Locale, HomeContent> = { fr: homeFr, en: homeEn };
const projects: Record<Locale, Record<ProjectSlug, Project>> = { fr: projectsFr, en: projectsEn };

export function getHome(locale: Locale): HomeContent {
  return home[locale];
}

export function getProject(locale: Locale, slug: ProjectSlug): Project {
  return projects[locale][slug];
}

export function getProjects(locale: Locale): Project[] {
  return projectSlugs.map((slug) => projects[locale][slug]);
}

export function isProjectSlug(value: string): value is ProjectSlug {
  return (projectSlugs as readonly string[]).includes(value);
}
