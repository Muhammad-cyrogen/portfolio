import type { MetadataRoute } from 'next';
import { getBootstrapData } from '@/lib/api';
import { SUPPORTED_LANGS } from '@/lib/types';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ).replace(/\/+$/, '');

  const data = await getBootstrapData('uz');
  const entries: MetadataRoute.Sitemap = [];

  for (const lang of SUPPORTED_LANGS) {
    entries.push({
      url: `${siteUrl}/${lang}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    });
    entries.push({
      url: `${siteUrl}/${lang}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    });

    for (const project of data.projects) {
      entries.push({
        url: `${siteUrl}/${lang}/projects/${project.slug}`,
        lastModified: new Date(project.createdAt),
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }

    for (const post of data.latestPosts) {
      entries.push({
        url: `${siteUrl}/${lang}/blog/${post.slug}`,
        lastModified: new Date(post.publishedAt || post.createdAt),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  return entries;
}
