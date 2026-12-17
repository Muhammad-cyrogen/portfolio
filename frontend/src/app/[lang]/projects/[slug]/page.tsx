import { ArrowLeft, Code2, ExternalLink, Eye } from 'lucide-react';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { AnalyticsTracker } from '@/components/public/AnalyticsTracker';
import { getProjectDetail } from '@/lib/api';
import { normalizeLang } from '@/lib/types';

export default async function ProjectCaseStudyPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string; slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  const { preview } = await searchParams;
  const lang = normalizeLang(rawLang);
  const isPreview = preview === '1' || preview === 'true';

  const cookieStore = isPreview ? await cookies() : null;
  const cookieHeader = cookieStore ? cookieStore.toString() : undefined;

  const result = await getProjectDetail(slug, lang, isPreview, cookieHeader);
  if (!result) notFound();
  if (result.redirectTo) {
    permanentRedirect(`/${lang}/projects/${result.redirectTo}`);
  }
  const project = result.project;
  if (!project) notFound();

  const backLabel =
    lang === 'ru' ? 'Назад к проектам' : lang === 'en' ? 'Back to Projects' : 'Loyihalarga qaytish';

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      {!isPreview && (
        <AnalyticsTracker
          type="PROJECT_VIEW"
          path={`/${lang}/projects/${project.slug}`}
          targetSlug={project.slug}
        />
      )}

      {isPreview && (
        <div className="mb-6 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs font-mono text-amber-300">
          DRAFT PREVIEW — Faqat admin ko‘rishi mumkin
        </div>
      )}

      <Link
        href={`/${lang}#projects`}
        className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-bright)]"
      >
        <ArrowLeft className="h-4 w-4" />
        {backLabel}
      </Link>

      <header className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-muted)]">
          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-0.5 uppercase text-[var(--accent-bright)]">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" />
            {project.viewsCount}
          </span>
        </div>

        <h1 className="font-heading text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="text-lg text-[var(--text-secondary)]">{project.shortDesc}</p>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-bright)]"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-bright)]"
            >
              <Code2 className="h-4 w-4" />
              GitHub
            </a>
          )}
        </div>
      </header>

      {project.coverImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.coverImage}
          alt={project.title}
          className="mt-8 w-full rounded-2xl border border-[var(--border-color)] object-cover"
        />
      )}

      {project.caseStudy && (
        <div
          className="rich-content mt-10"
          dangerouslySetInnerHTML={{ __html: project.caseStudy }}
        />
      )}

      {project.gallery.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {project.gallery.map((img, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={img}
              alt={`${project.title} screenshot ${i + 1}`}
              className="w-full rounded-xl border border-[var(--border-color)] object-cover"
            />
          ))}
        </div>
      )}
    </article>
  );
}
