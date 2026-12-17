'use client';

import { ArrowRight, Download, Mail, Terminal } from 'lucide-react';
import { getPublicApiUrl } from '@/lib/api';
import type { BootstrapData, SupportedLang } from '@/lib/types';
import { CountUpValue, MagneticButton, SpotlightCard } from './MotionPrimitives';

export function HeroSection({
  lang,
  hero,
  hasCv,
  downloadCvLabel,
}: {
  lang: SupportedLang;
  hero: NonNullable<BootstrapData['hero']>;
  hasCv: boolean;
  downloadCvLabel: string;
}) {
  const code = hero.codeCard;

  return (
    <section
      id="hero"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
    >
      {/* Dot-Grid + Subtle Breathing Emerald Aurora Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(var(--border-strong) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full blur-3xl opacity-35 animate-pulse"
        style={{
          background:
            'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy — SSR opacity: 1 for instant LCP */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-mono text-[var(--accent-bright)] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-bright)] animate-pulse" />
              {hero.badge}
            </div>

            <h1 className="font-heading text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
              {hero.title}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {hero.subtitle}
            </p>

            {/* Magnetic CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticButton
                href="#projects"
                className="inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_var(--accent-glow)] hover:bg-[var(--accent-bright)] transition-colors"
              >
                {hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-card)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] transition-colors"
              >
                <Mail className="h-4 w-4" />
                {hero.ctaSecondary}
              </MagneticButton>

              {hasCv && (
                <MagneticButton
                  href={`${getPublicApiUrl()}/public/cv/${lang}/download`}
                  className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <Download className="h-4 w-4" />
                  {downloadCvLabel}
                </MagneticButton>
              )}
            </div>

            {/* CountUp Stats */}
            {hero.stats.length > 0 && (
              <div className="grid grid-cols-3 gap-3 pt-6 max-w-md">
                {hero.stats.map((stat, idx) => (
                  <SpotlightCard key={idx} className="p-4 text-center">
                    <div className="text-2xl font-bold text-[var(--accent-bright)] sm:text-3xl">
                      <CountUpValue value={stat.value} />
                    </div>
                    <div className="mt-1 text-xs text-[var(--text-secondary)]">
                      {stat.label}
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            )}
          </div>

          {/* Right Stylized Code Card */}
          <div className="lg:col-span-5">
            <SpotlightCard className="p-0">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-code)] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-[#9FB3AC]">
                  <Terminal className="h-3.5 w-3.5 text-[#34D399]" />
                  {code?.filename || 'portfolio.config.js'}
                </div>
              </div>
              <pre className="overflow-x-auto bg-[var(--bg-code)] p-5 font-mono text-xs leading-6 text-[#E6F0EC] sm:text-[13px]">
                <code>
                  <span className="text-[#4DD0E1]">export const</span>{' '}
                  <span className="text-[#34D399]">developer</span> = {'{\n'}
                  {'  '}name: <span className="text-[#A7F3D0]">&apos;{code?.name || 'Muhammadyusuf'}&apos;</span>,{'\n'}
                  {'  '}role: <span className="text-[#A7F3D0]">&apos;{code?.role || 'Frontend Developer'}&apos;</span>,{'\n'}
                  {'  '}stack: [
                  {(code?.stack || ['React', 'Next.js', 'NestJS', 'Figma']).map((s, i, arr) => (
                    <span key={s}>
                      <span className="text-[#6EE7B7]">&apos;{s}&apos;</span>
                      {i < arr.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                  ],{'\n'}
                  {'  '}focus: <span className="text-[#A7F3D0]">&apos;{code?.focus || 'Digital Solutions'}&apos;</span>,{'\n'}
                  {'  '}available: <span className="text-[#34D399]">true</span>,{'\n'}
                  {'};'}
                </code>
              </pre>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
