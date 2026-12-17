import { getFallbackBootstrap } from './fallback-data';
import type {
  BlogPostItem,
  BootstrapData,
  ProjectItem,
  SupportedLang,
} from './types';

export function getInternalApiUrl(): string {
  return (
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:4000/api'
  ).replace(/\/+$/, '');
}

export function getPublicApiUrl(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'
  ).replace(/\/+$/, '');
}

export async function getBootstrapData(
  lang: SupportedLang,
): Promise<BootstrapData> {
  try {
    const res = await fetch(`${getInternalApiUrl()}/public/bootstrap?lang=${lang}`, {
      next: { tags: ['portfolio'], revalidate: 300 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as BootstrapData;
    if (!data || !data.hero) return getFallbackBootstrap(lang);
    return data;
  } catch {
    return getFallbackBootstrap(lang);
  }
}

export async function getProjectDetail(
  slug: string,
  lang: SupportedLang,
  preview = false,
  cookieHeader?: string,
): Promise<{ project?: ProjectItem; redirectTo?: string } | null> {
  try {
    const res = await fetch(
      `${getInternalApiUrl()}/public/projects/${encodeURIComponent(slug)}?lang=${lang}${preview ? '&preview=1' : ''}`,
      {
        headers: cookieHeader ? { cookie: cookieHeader } : undefined,
        ...(preview
          ? { cache: 'no-store' as const }
          : { next: { tags: ['portfolio', 'projects', `project:${slug}`], revalidate: 300 } }),
      },
    );
    if (!res.ok) return null;
    return (await res.json()) as { project?: ProjectItem; redirectTo?: string };
  } catch {
    const fallback = getFallbackBootstrap(lang).projects.find((p) => p.slug === slug);
    return fallback ? { project: fallback } : null;
  }
}

export async function getBlogPosts(lang: SupportedLang): Promise<BlogPostItem[]> {
  try {
    const res = await fetch(`${getInternalApiUrl()}/public/blog?lang=${lang}`, {
      next: { tags: ['portfolio', 'blog'], revalidate: 300 },
    });
    if (!res.ok) return [];
    return (await res.json()) as BlogPostItem[];
  } catch {
    return [];
  }
}

export async function getBlogDetail(
  slug: string,
  lang: SupportedLang,
  preview = false,
  cookieHeader?: string,
): Promise<{ post?: BlogPostItem; redirectTo?: string } | null> {
  try {
    const res = await fetch(
      `${getInternalApiUrl()}/public/blog/${encodeURIComponent(slug)}?lang=${lang}${preview ? '&preview=1' : ''}`,
      {
        headers: cookieHeader ? { cookie: cookieHeader } : undefined,
        ...(preview
          ? { cache: 'no-store' as const }
          : { next: { tags: ['portfolio', 'blog', `blog:${slug}`], revalidate: 300 } }),
      },
    );
    if (!res.ok) return null;
    return (await res.json()) as { post?: BlogPostItem; redirectTo?: string };
  } catch {
    return null;
  }
}

/**
 * Generates safe SSR CSS override rules from Admin ThemeConfig tokens (zero FOUC).
 */
export function buildCustomThemeCss(
  theme: BootstrapData['theme'],
): string | null {
  if (!theme) return null;

  const sanitizeEntries = (tokens?: Record<string, string>) => {
    if (!tokens || typeof tokens !== 'object') return '';
    return Object.entries(tokens)
      .filter(
        ([k, v]) =>
          /^--[a-z0-9-]+$/i.test(k) &&
          typeof v === 'string' &&
          /^[#a-z0-9(),.\s%-]+$/i.test(v),
      )
      .map(([k, v]) => `  ${k}: ${v};`)
      .join('\n');
  };

  const lightCss = sanitizeEntries(theme.lightTokens);
  const darkCss = sanitizeEntries(theme.darkTokens);
  if (!lightCss && !darkCss) return null;

  return `:root {\n${lightCss}\n}\n[data-theme="dark"], .dark {\n${darkCss}\n}`;
}
