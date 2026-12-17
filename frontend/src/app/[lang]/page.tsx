import { AnalyticsTracker } from '@/components/public/AnalyticsTracker';
import {
  AboutSection,
  BlogPreviewSection,
  TestimonialsSection,
} from '@/components/public/BlogAboutTestimonials';
import { ContactSection } from '@/components/public/ContactFooter';
import { HeroSection } from '@/components/public/HeroSection';
import { ProjectsSection } from '@/components/public/ProjectsSection';
import {
  ExperienceSection,
  ServicesSection,
  SkillsSection,
} from '@/components/public/ServicesExperienceSkills';
import { getBootstrapData } from '@/lib/api';
import { normalizeLang } from '@/lib/types';

export default async function PortfolioHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = normalizeLang(rawLang);
  const data = await getBootstrapData(lang);

  const visibleSections = [...data.sections]
    .filter((s) => s.isVisible)
    .sort((a, b) => a.order - b.order);

  const uiLabels = data.settings?.uiLabels || {};
  const socialLinks = data.settings?.socialLinks || [];
  const hasCv = data.cvs.length > 0;

  return (
    <>
      <AnalyticsTracker type="PAGE_VIEW" path={`/${lang}`} />
      {visibleSections.map((section) => {
        switch (section.key) {
          case 'hero':
            return data.hero ? (
              <HeroSection
                key={section.key}
                lang={lang}
                hero={data.hero}
                hasCv={hasCv}
                downloadCvLabel={uiLabels.downloadCv || 'CV'}
              />
            ) : null;
          case 'about':
            return (
              <AboutSection
                key={section.key}
                section={section}
                about={data.about}
              />
            );
          case 'projects':
            return (
              <ProjectsSection
                key={section.key}
                lang={lang}
                section={section}
                projects={data.projects}
                uiLabels={uiLabels}
              />
            );
          case 'services':
            return (
              <ServicesSection
                key={section.key}
                section={section}
                services={data.services}
              />
            );
          case 'experience':
            return (
              <ExperienceSection
                key={section.key}
                lang={lang}
                section={section}
                experience={data.experience}
              />
            );
          case 'skills':
            return (
              <SkillsSection
                key={section.key}
                section={section}
                skills={data.skills}
              />
            );
          case 'testimonials':
            return (
              <TestimonialsSection
                key={section.key}
                section={section}
                testimonials={data.testimonials}
              />
            );
          case 'blog':
            return (
              <BlogPreviewSection
                key={section.key}
                lang={lang}
                section={section}
                posts={data.latestPosts}
              />
            );
          case 'contact':
            return (
              <ContactSection
                key={section.key}
                lang={lang}
                section={section}
                socialLinks={socialLinks}
                sendLabel={uiLabels.sendMessage || 'Xabar yuborish'}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
