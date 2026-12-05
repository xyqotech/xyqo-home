import { getHome, getProjects } from '../content';
import { CONTACT_EMAIL, LINKEDIN_URL, SITE_URL } from '../content/shared';
import type { HomeContent } from '../content/types';
import type { Locale } from './i18n';

type CareerEntry = HomeContent['career']['entries'][number];

const text = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (value: string) => text(value).replace(/"/g, '&quot;');
/** L'adresse telle qu'on la lit sur une page imprimée : sans protocole ni barre finale. */
const bare = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
const link = (href: string, label = bare(href)) => `<a href="${attr(href)}">${text(label)}</a>`;
const list = (items: string[]) => `<ul>${items.map((item) => `<li>${text(item)}</li>`).join('')}</ul>`;

// Les couleurs du site (tailwind.config.js, palette « console »), sur fond clair pour l'impression.
const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font: 9pt/1.42 Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #0b1424; }
a { color: inherit; text-decoration: none; }
p, ul, h1, h2, h3 { margin: 0; }
ul { padding: 0; list-style: none; }
.page { width: 210mm; height: 297mm; display: flex; flex-direction: column; overflow: hidden; }
.page + .page { break-before: page; }
.top { background: #0b1424; color: #e6f6fb; padding: 11mm 15mm 8mm; }
.brand { font-size: 7.6pt; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #22c3d6; }
h1 { margin-top: 3mm; font-size: 27pt; line-height: 1.1; font-weight: 700; letter-spacing: -0.01em; }
.role { margin-top: 1.5mm; font-size: 11.5pt; color: #9fc0d4; }
.promise { margin-top: 4mm; max-width: 150mm; font-size: 13pt; line-height: 1.3; }
.contact { display: flex; gap: 7mm; margin-top: 5mm; font-size: 8.6pt; }
.contact a { border-bottom: 0.2mm solid #22c3d6; padding-bottom: 0.3mm; }
.body { flex: 1; padding: 7mm 15mm 9mm; }
.body > section + section { margin-top: 6mm; }
h2 { margin-bottom: 3mm; padding-bottom: 1.4mm; border-bottom: 0.25mm solid #d5dee8; font-size: 8.2pt; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #0a6fc2; }
h3 { font-size: 9.6pt; font-weight: 700; }
.results { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; }
.results li { padding: 3mm; border-radius: 1.6mm; background: #f1f5f9; }
.results strong { display: block; font-size: 15pt; line-height: 1.1; }
.results span { display: block; margin-top: 1mm; line-height: 1.3; }
.results small { display: block; margin-top: 1.6mm; font-size: 7.6pt; line-height: 1.35; color: #46586f; }
.entry { display: grid; grid-template-columns: 37mm 1fr; column-gap: 3mm; break-inside: avoid; }
.entry + .entry { margin-top: 2.7mm; }
.entry .when { padding-top: 0.4mm; font-size: 8.1pt; color: #46586f; white-space: nowrap; }
.entry h3 span { font-weight: 500; color: #0a6fc2; }
.entry p { margin-top: 0.8mm; }
.earlier { margin-top: 5mm; }
.earlier h3 { margin-bottom: 2mm; font-size: 8.8pt; color: #46586f; }
.earlier .entry + .entry { margin-top: 1.6mm; }
.earlier .entry h3 { display: inline; margin: 0; font-size: 9pt; color: #0b1424; }
.earlier .entry p { display: inline; }
.earlier .entry p::before { content: ' — '; color: #46586f; }
.pillars { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; }
.pillars > li { padding: 3.2mm; border-radius: 1.6mm; background: #f1f5f9; }
.pillars ul { margin-top: 1.6mm; }
.pillars ul li { position: relative; padding-left: 3mm; line-height: 1.36; }
.pillars ul li + li { margin-top: 1mm; }
.pillars ul li::before { content: ''; position: absolute; left: 0; top: 1.7mm; width: 1.1mm; height: 1.1mm; border-radius: 50%; background: #22c3d6; }
.projects > li { display: grid; grid-template-columns: 46mm 1fr; column-gap: 4mm; break-inside: avoid; }
.projects > li + li { margin-top: 3mm; }
.badge { display: inline-block; margin-top: 0.8mm; padding: 0.3mm 1.8mm; border: 0.2mm solid #b9c7d6; border-radius: 3mm; font-size: 7.3pt; color: #46586f; }
.projects a { display: block; margin-top: 0.5mm; font-size: 7.8pt; color: #0a6fc2; }
.columns { display: grid; grid-template-columns: 2fr 1fr; column-gap: 8mm; }
.columns li + li { margin-top: 1mm; }
.inline li { display: inline; }
.inline li + li::before { content: ' · '; color: #46586f; }
.foot { display: flex; justify-content: space-between; margin: 0 15mm; padding: 3mm 0 9mm; border-top: 0.25mm solid #d5dee8; font-size: 8pt; color: #46586f; }
.foot strong { color: #0b1424; }
`;

function entry(item: CareerEntry): string {
  return `<div class="entry"><span class="when">${text(item.period)}</span><div><h3>${text(item.role)} <span>· ${text(item.org)}</span></h3><p>${text(item.summary)}</p></div></div>`;
}

/**
 * Le CV en HTML, prêt à imprimer en PDF sur deux pages A4.
 * C'est une mise en page du contenu du site : aucun texte n'est écrit ici, pour que les deux ne puissent pas diverger.
 */
export function cvHtml(locale: Locale): string {
  const home = getHome(locale);
  const { hero, missions, career, expertise } = home;
  const homeUrl = `${SITE_URL}/${locale}`;

  const results = missions.items
    .map(
      (mission) =>
        `<li><strong>${text(mission.result)}</strong><span>${text(mission.resultDetail)}</span><small>${text(mission.company)}<br>${text(mission.period)}</small></li>`,
    )
    .join('');

  // Comme sur le site : les piliers dans l'ordre (l'IA en dernier), puis le coach.
  const pillars = [...expertise.pillars, expertise.coach]
    .map((pillar) => `<li><h3>${text(pillar.title)}</h3>${list(pillar.items)}</li>`)
    .join('');

  // Deux pages A4, pleines : le CV liste les produits. Le cas des agents d'IA, qui n'en est pas un, se lit sur le site.
  const projects = getProjects(locale)
    .filter((project) => project.slug !== 'agents-playwright')
    .map((project) => {
      const url = `${homeUrl}/projects/${project.slug}`;
      return `<li><div><h3>${text(project.name)}</h3><span class="badge">${text(project.badge.label)}</span></div><div><p>${text(project.pitch)}</p>${link(url)}</div></li>`;
    })
    .join('');

  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<title>${text(home.meta.title)}</title>
<style>${CSS}</style>
</head>
<body>
<div class="page">
<header class="top">
<p class="brand">${text(hero.brandLine)}</p>
<h1>${text(hero.name)}</h1>
<p class="role">${text(`${hero.title} — ${hero.founder}`)}</p>
<p class="promise">${text(hero.promise)}</p>
<ul class="contact"><li>${link(`mailto:${CONTACT_EMAIL}`, CONTACT_EMAIL)}</li><li>${link(LINKEDIN_URL)}</li><li>${link(homeUrl)}</li></ul>
</header>
<div class="body">
<section><h2>${text(missions.title)}</h2><ul class="results">${results}</ul></section>
<section><h2>${text(career.title)}</h2>${career.entries.map(entry).join('')}
<div class="earlier"><h3>${text(career.earlierTitle)}</h3>${career.earlier.map(entry).join('')}</div></section>
</div>
</div>
<div class="page">
<div class="body">
<section><h2>${text(expertise.title)}</h2><ul class="pillars">${pillars}</ul></section>
<section><h2>${text(home.projectsSection.title)}</h2><ul class="projects">${projects}</ul></section>
<section class="columns">
<div><h2>${text(career.education.title)}</h2>${list(career.education.items)}</div>
<div><h2>${text(career.certifications.title)}</h2><div class="inline">${list(career.certifications.items)}</div></div>
</section>
</div>
<footer class="foot"><strong>${text(home.footer.tagline)}</strong>${link(homeUrl)}</footer>
</div>
</body>
</html>
`;
}
