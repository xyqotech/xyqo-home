import { notFound } from 'next/navigation';
import { getHome, getProjects } from '@/content';
import { GITHUB_ORG_URL, LINKEDIN_URL, SITE_URL, clientLogos } from '@/content/shared';
import { isLocale } from '@/lib/i18n';
import Hero from '@/components/portfolio/Hero';
import ClientMarquee from '@/components/portfolio/ClientMarquee';
import MissionsSection from '@/components/portfolio/MissionsSection';
import ArchitectureFlow from '@/components/portfolio/ArchitectureFlow';
import Section from '@/components/portfolio/Section';
import ProjectCard from '@/components/portfolio/ProjectCard';
import TestsSection from '@/components/portfolio/TestsSection';
import Ecosystem from '@/components/portfolio/Ecosystem';
import ExpertiseSection from '@/components/portfolio/ExpertiseSection';
import CareerSection from '@/components/portfolio/CareerSection';
import RecommendationsSection from '@/components/portfolio/RecommendationsSection';
import OffersSection from '@/components/portfolio/OffersSection';
import ContactSection from '@/components/portfolio/ContactSection';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const home = getHome(locale);
  const projects = getProjects(locale);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: home.hero.name,
    jobTitle: home.hero.title,
    url: `${SITE_URL}/${locale}`,
    sameAs: [LINKEDIN_URL, GITHUB_ORG_URL],
    worksFor: { '@type': 'Organization', name: 'XYQO', url: SITE_URL },
    knowsLanguage: ['fr', 'en'],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Hero content={home} />
      {/* La preuve d'abord : qui m'a fait confiance, ce que j'y ai obtenu, puis ce que je propose. */}
      <section id="clients" aria-labelledby="clients-title" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-4 md:scroll-mt-20">
        <ClientMarquee logos={clientLogos} labels={home.career.clients} />
      </section>
      <MissionsSection content={home} locale={locale} />
      <OffersSection content={home} />
      <Section id="method" title={home.method.title} intro={home.method.intro}>
        {/* Même largeur que dans les études de cas : au-delà, le schéma grossit sans rien gagner en lisibilité. */}
        <div className="max-w-4xl">
          <ArchitectureFlow flow={home.method.flow} labels={home.method.labels} showExchanges={false} />
        </div>
      </Section>
      <Section id="projects" title={home.projectsSection.title} intro={home.projectsSection.intro}>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard
                project={project}
                locale={locale}
                readLabel={home.projectsSection.readCaseStudy}
                stackLabel={home.projectsSection.stackLabel}
                audienceLabel={home.projectsSection.audienceLabel}
              />
            </li>
          ))}
        </ul>
        <Ecosystem content={home.projectsSection.ecosystem} projects={projects} locale={locale} />
      </Section>
      <TestsSection content={home} projects={projects} locale={locale} />
      <ExpertiseSection content={home} />
      <CareerSection content={home} />
      <RecommendationsSection content={home} locale={locale} />
      <ContactSection locale={locale} content={home} />
    </>
  );
}
