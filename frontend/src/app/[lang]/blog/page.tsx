import { ArrowLeft, BookOpen, Clock } from 'lucide-react';
import Link from 'next/link';
import { SpotlightCard } from '@/components/public/MotionPrimitives';
import { getBlogPosts } from '@/lib/api';
import { normalizeLang } from '@/lib/types';

export default async function BlogListPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = normalizeLang(rawLang);
  const posts = await getBlogPosts(lang);

  const title = lang === 'ru' ? 'Блог и статьи' : lang === 'en' ? 'Blog & Articles' : 'Blog va maqolalar';
  const backLabel = lang === 'ru' ? 'На главную' : lang === 'en' ? 'Back Home' : 'Bosh sahifaga';
  const minLabel = lang === 'ru' ? 'мин' : lang === 'en' ? 'min' : 'daq';

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href={`/${lang}`}
        className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-bright)]"
      >
        <ArrowLeft className="h-4 w-4" />
        {backLabel}
      </Link>

      <h1 className="mt-6 font-heading text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
        {title}
      </h1>

      {posts.length === 0 ? (
        <SpotlightCard className="mt-10 p-12 text-center text-sm text-[var(--text-secondary)]">
          <BookOpen className="mx-auto mb-3 h-8 w-8 text-[var(--accent-bright)]/60" />
          {lang === 'ru'
            ? 'Статей пока нет.'
            : lang === 'en'
              ? 'No articles published yet.'
              : 'Hozircha maqolalar joylanmagan.'}
        </SpotlightCard>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.id} href={`/${lang}/blog/${post.slug}`} className="block">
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
                  <h2 className="mt-2 font-heading text-lg font-bold text-[var(--text-primary)]">
                    {post.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-[var(--text-secondary)] line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </SpotlightCard>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
