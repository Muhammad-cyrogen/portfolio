'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, Layers } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { ProjectItem, SectionItem, SupportedLang } from '@/lib/types';
import { ScrollReveal, SpotlightCard } from './MotionPrimitives';

export function SectionHeader({ section }: { section: SectionItem }) {
  return (
    <ScrollReveal className="mb-10 max-w-2xl">
      {section.eyebrow && (
        <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent-bright)]">
          {section.eyebrow}
        </span>
      )}
      <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        {section.heading}
      </h2>
      {section.subheading && (
        <p className="mt-3 text-base text-[var(--text-secondary)]">
          {section.subheading}
        </p>
      )}
    </ScrollReveal>
  );
}

export function ProjectsSection({
  lang,
  section,
  projects,
  uiLabels,
}: {
  lang: SupportedLang;
  section: SectionItem;
  projects: ProjectItem[];
  uiLabels: Record<string, string>;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      if (p.category) set.add(p.category);
    }
    return ['all', ...Array.from(set)];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const categoryLabels: Record<string, string> = {
    all: uiLabels.allProjects || 'Barchasi',
    web: 'Web Apps',
    telegram: 'Telegram Bots',
    tools: 'Tools',
  };

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader section={section} />

          {/* Category Filter Pills */}
          {categories.length > 2 && (
            <div className="mb-10 flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-mono font-medium transition-all ${
                      active
                        ? 'bg-[var(--accent-primary)] text-white shadow-[0_0_20px_var(--accent-glow)]'
                        : 'border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {categoryLabels[cat] || cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <SpotlightCard className="flex h-full flex-col">
                  {/* Cover preview */}
                  <div className="relative h-44 overflow-hidden border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
                    {project.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--bg-surface)] via-[var(--bg-secondary)] to-[var(--bg-elevated)]">
                        <Layers className="h-10 w-10 text-[var(--accent-primary)]/40 transition-transform duration-500 group-hover:scale-110 group-hover:text-[var(--accent-bright)]/70" />
                      </div>
                    )}
                    <span className="absolute top-3 right-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)]/80 px-2.5 py-0.5 font-mono text-[11px] uppercase text-[var(--accent-bright)] backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-bright)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.shortDesc}
                    </p>

                    {/* Tech stack */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="mt-5 flex items-center justify-between border-t border-[var(--border-color)] pt-4 text-xs font-medium">
                      <Link
                        href={`/${lang}/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-[var(--accent-bright)] hover:underline"
                      >
                        {uiLabels.viewCaseStudy || 'Case Study'}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>

                      <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{uiLabels.liveDemo || 'Demo'}</span>
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            <span>{uiLabels.sourceCode || 'GitHub'}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
