'use client';

import { ArrowRight, BookOpen, Clock, Star } from 'lucide-react';
import Link from 'next/link';
import type {
  BlogPostItem,
  BootstrapData,
  SectionItem,
  SupportedLang,
  TestimonialItem,
} from '@/lib/types';
import { ScrollReveal, SpotlightCard } from './MotionPrimitives';
import { SectionHeader } from './ProjectsSection';

export function AboutSection({
  section,
  about,
}: {
  section: SectionItem;
  about: BootstrapData['about'];
}) {
  if (!about) return null;

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeader section={section} />
        <SpotlightCard className="p-6 sm:p-8">
          <div className="grid items-center gap-8 md:grid-cols-12">
            {about.avatarUrl && (
              <div className="md:col-span-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={about.avatarUrl}
                  alt={about.title}
                  className="aspect-square w-full rounded-2xl object-cover border border-[var(--border-color)]"
                />
              </div>
            )}
            <div className={about.avatarUrl ? 'md:col-span-8' : 'md:col-span-12'}>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {about.bio}
              </p>
              {about.highlights.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {about.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-mono text-[var(--accent-bright)]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}

export function TestimonialsSection({
  section,
  testimonials,
}: {
  section: SectionItem;
  testimonials: TestimonialItem[];
}) {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeader section={section} />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <ScrollReveal key={t.id} delay={idx * 0.06}>
              <SpotlightCard className="flex h-full flex-col p-6">
                <div className="mb-4 flex gap-1 text-[var(--accent-bright)]">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  &ldquo;{t.content}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-[var(--border-color)] pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-primary)]/15 font-heading text-sm font-bold text-[var(--accent-bright)]">
                    {t.authorName.slice(0, 1).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--text-primary)]">
                      {t.authorName}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {t.authorRole}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogPreviewSection({
  lang,
  section,
  posts,
}: {
  lang: SupportedLang;
  section: SectionItem;
  posts: BlogPostItem[];
}) {
  const allLabel =
    lang === 'ru'
      ? 'Все статьи'
      : lang === 'en'
        ? 'All Articles'
        : 'Barcha maqolalar';
  const minLabel = lang === 'ru' ? 'мин' : lang === 'en' ? 'min' : 'daq';

  return (
    <section id="blog" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader section={section} />
          <Link
            href={`/${lang}/blog`}
            className="mb-10 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-bright)] hover:underline"
          >
            {allLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {posts.length === 0 ? (
          <SpotlightCard className="p-8 text-center text-sm text-[var(--text-secondary)]">
            <BookOpen className="mx-auto mb-3 h-7 w-7 text-[var(--accent-bright)]/60" />
            {lang === 'ru'
              ? 'Новые статьи скоро появятся.'
              : lang === 'en'
                ? 'New articles coming soon.'
                : 'Tez orada yangi maqolalar joylanadi.'}
          </SpotlightCard>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((post, idx) => (
              <ScrollReveal key={post.id} delay={idx * 0.06}>
                <Link href={`/${lang}/blog/${post.slug}`} className="block h-full">
                  <SpotlightCard className="flex h-full flex-col overflow-hidden">
                    {post.coverImage && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="h-44 w-full object-cover border-b border-[var(--border-color)]"
                      />
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                        <span>{post.tags[0] || 'Article'}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readingTime} {minLabel}
                        </span>
                      </div>
                      <h3 className="mt-2 font-heading text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-bright)] transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm text-[var(--text-secondary)] line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </SpotlightCard>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
