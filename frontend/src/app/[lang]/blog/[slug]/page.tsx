import { ArrowLeft, Clock, Eye } from 'lucide-react';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { AnalyticsTracker } from '@/components/public/AnalyticsTracker';
import { getBlogDetail } from '@/lib/api';
import { normalizeLang } from '@/lib/types';

export default async function BlogDetailPage({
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

  const result = await getBlogDetail(slug, lang, isPreview, cookieHeader);
  if (!result) notFound();
  if (result.redirectTo) {
    permanentRedirect(`/${lang}/blog/${result.redirectTo}`);
  }
  const post = result.post;
  if (!post) notFound();

  const backLabel =
    lang === 'ru' ? 'Все статьи' : lang === 'en' ? 'All Articles' : 'Barcha maqolalar';
  const minLabel = lang === 'ru' ? 'мин' : lang === 'en' ? 'min' : 'daq';

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      {!isPreview && (
        <AnalyticsTracker
          type="BLOG_VIEW"
          path={`/${lang}/blog/${post.slug}`}
          targetSlug={post.slug}
        />
      )}

      {isPreview && (
        <div className="mb-6 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs font-mono text-amber-300">
          DRAFT PREVIEW — Faqat admin ko‘rishi mumkin
        </div>
      )}

      <Link
        href={`/${lang}/blog`}
        className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-bright)]"
      >
        <ArrowLeft className="h-4 w-4" />
        {backLabel}
      </Link>

      <header className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-muted)]">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[var(--accent-bright)]"
            >
              #{tag}
            </span>
          ))}
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTime} {minLabel}
          </span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" />
            {post.viewsCount}
          </span>
        </div>

        <h1 className="font-heading text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {post.title}
        </h1>
        <p className="text-lg text-[var(--text-secondary)]">{post.excerpt}</p>
      </header>

      {post.coverImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.coverImage}
          alt={post.title}
          className="mt-8 w-full rounded-2xl border border-[var(--border-color)] object-cover"
        />
      )}

      {post.content && (
        <div
          className="rich-content mt-10"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      )}
    </article>
  );
}
