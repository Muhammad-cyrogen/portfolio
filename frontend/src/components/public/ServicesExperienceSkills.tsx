'use client';

import { Briefcase, MapPin } from 'lucide-react';
import type {
  ExperienceItem,
  SectionItem,
  ServiceItem,
  SkillItem,
  SupportedLang,
} from '@/lib/types';
import { DynamicIcon, ScrollReveal, SpotlightCard } from './MotionPrimitives';
import { SectionHeader } from './ProjectsSection';

export function ServicesSection({
  section,
  services,
}: {
  section: SectionItem;
  services: ServiceItem[];
}) {
  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeader section={section} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <ScrollReveal key={service.id} delay={idx * 0.05}>
              <SpotlightCard className="h-full p-6">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-primary)]/10 text-[var(--accent-bright)]">
                  <DynamicIcon name={service.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {service.description}
                </p>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function formatMonthYear(dateStr: string, lang: SupportedLang) {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return '';
  const locale = lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-US' : 'uz-UZ';
  return date.toLocaleDateString(locale, { year: 'numeric', month: 'short' });
}

export function ExperienceSection({
  lang,
  section,
  experience,
}: {
  lang: SupportedLang;
  section: SectionItem;
  experience: ExperienceItem[];
}) {
  if (experience.length === 0) return null;

  const presentLabel =
    lang === 'ru' ? 'По настоящее время' : lang === 'en' ? 'Present' : 'Hozirgi vaqt';

  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeader section={section} />

        <div className="relative space-y-6 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-[var(--border-strong)] sm:before:left-6">
          {experience.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 0.06} className="relative pl-12 sm:pl-16">
              <span className="absolute left-2 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--accent-bright)] bg-[var(--bg-primary)] sm:left-3.5">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-bright)]" />
              </span>

              <SpotlightCard className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                      {item.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-[var(--accent-bright)]">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Briefcase className="h-3.5 w-3.5" />
                        {item.company}
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
                    {formatMonthYear(item.startDate, lang)} —{' '}
                    {item.isCurrent || !item.endDate
                      ? presentLabel
                      : formatMonthYear(item.endDate, lang)}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsSection({
  section,
  skills,
}: {
  section: SectionItem;
  skills: SkillItem[];
}) {
  const marqueeSkills = skills.filter((s) => s.showInMarquee);
  const doubled = [...marqueeSkills, ...marqueeSkills];

  return (
    <section id="skills" className="py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeader section={section} />
      </div>

      {/* Infinite Smooth Marquee (pauses on hover) */}
      {marqueeSkills.length > 0 && (
        <div className="relative my-6 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex min-w-max animate-[marquee_28s_linear_infinite] gap-4 hover:[animation-play-state:paused]">
            {doubled.map((skill, idx) => (
              <div
                key={`${skill.id}-${idx}`}
                className="flex items-center gap-2.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-2.5 backdrop-blur-md hover:border-[var(--accent-bright)] transition-colors"
              >
                <DynamicIcon
                  name={skill.icon}
                  className="h-4 w-4 text-[var(--accent-bright)]"
                />
                <span className="font-mono text-sm font-medium text-[var(--text-primary)]">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
