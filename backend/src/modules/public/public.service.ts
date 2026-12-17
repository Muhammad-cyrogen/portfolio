import { Injectable, NotFoundException } from '@nestjs/common';
import { RedirectEntityType } from '@prisma/client';
import {
  pickLocalized,
  resolveLang,
  type SupportedLang,
} from '../../common/utils/i18n.util.js';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class PublicService {
  constructor(private readonly prisma: PrismaService) {}

  private localizeProject(
    p: {
      id: string;
      slug: string;
      title: unknown;
      shortDesc: unknown;
      caseStudy: unknown;
      coverImage: string | null;
      gallery: string[];
      techStack: string[];
      category: string;
      liveUrl: string | null;
      githubUrl: string | null;
      isFeatured: boolean;
      isPublished: boolean;
      viewsCount: number;
      order: number;
      createdAt: Date;
    },
    lang: SupportedLang,
    includeCaseStudy = false,
  ) {
    return {
      id: p.id,
      slug: p.slug,
      title: pickLocalized(p.title, lang),
      shortDesc: pickLocalized(p.shortDesc, lang),
      ...(includeCaseStudy ? { caseStudy: pickLocalized(p.caseStudy, lang) } : {}),
      coverImage: p.coverImage,
      gallery: p.gallery,
      techStack: p.techStack,
      category: p.category,
      liveUrl: p.liveUrl,
      githubUrl: p.githubUrl,
      isFeatured: p.isFeatured,
      isPublished: p.isPublished,
      viewsCount: p.viewsCount,
      order: p.order,
      createdAt: p.createdAt,
    };
  }

  private localizePost(
    post: {
      id: string;
      slug: string;
      title: unknown;
      excerpt: unknown;
      content: unknown;
      coverImage: string | null;
      tags: string[];
      readingTime: number;
      isPublished: boolean;
      viewsCount: number;
      publishedAt: Date | null;
      createdAt: Date;
    },
    lang: SupportedLang,
    includeContent = false,
  ) {
    return {
      id: post.id,
      slug: post.slug,
      title: pickLocalized(post.title, lang),
      excerpt: pickLocalized(post.excerpt, lang),
      ...(includeContent ? { content: pickLocalized(post.content, lang) } : {}),
      coverImage: post.coverImage,
      tags: post.tags,
      readingTime: post.readingTime,
      isPublished: post.isPublished,
      viewsCount: post.viewsCount,
      publishedAt: post.publishedAt,
      createdAt: post.createdAt,
    };
  }

  async getBootstrap(langRaw?: string) {
    const lang = resolveLang(langRaw);

    const [
      settings,
      theme,
      sections,
      hero,
      about,
      projects,
      services,
      experience,
      skills,
      testimonials,
      latestPosts,
      cvs,
    ] = await Promise.all([
      this.prisma.siteSettings.findUnique({ where: { id: 'singleton' } }),
      this.prisma.themeConfig.findUnique({ where: { id: 'singleton' } }),
      this.prisma.sectionConfig.findMany({ orderBy: { order: 'asc' } }),
      this.prisma.heroContent.findUnique({ where: { id: 'singleton' } }),
      this.prisma.aboutContent.findUnique({ where: { id: 'singleton' } }),
      this.prisma.project.findMany({
        where: { isPublished: true },
        orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
      }),
      this.prisma.service.findMany({
        where: { isVisible: true },
        orderBy: { order: 'asc' },
      }),
      this.prisma.experience.findMany({ orderBy: { order: 'asc' } }),
      this.prisma.skill.findMany({ orderBy: { order: 'asc' } }),
      this.prisma.testimonial.findMany({
        where: { isVisible: true },
        orderBy: { order: 'asc' },
      }),
      this.prisma.blogPost.findMany({
        where: { isPublished: true },
        orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
        take: 3,
      }),
      this.prisma.cvDocument.findMany({
        select: { lang: true, fileName: true, updatedAt: true },
      }),
    ]);

    const uiLabelsRaw = (settings?.uiLabels as Record<string, unknown>) || {};
    const uiLabels: Record<string, string> = {};
    for (const [k, v] of Object.entries(uiLabelsRaw)) {
      uiLabels[k] = pickLocalized(v, lang);
    }

    const heroStats = Array.isArray(hero?.stats)
      ? (hero.stats as Array<{ value: string; label: unknown }>).map((s) => ({
          value: s.value,
          label: pickLocalized(s.label, lang),
        }))
      : [];

    const aboutHighlights = Array.isArray(about?.highlights)
      ? (about.highlights as unknown[]).map((h) => pickLocalized(h, lang))
      : [];

    return {
      lang,
      settings: settings
        ? {
            siteName: settings.siteName,
            logoUrl: settings.logoUrl,
            faviconUrl: settings.faviconUrl,
            ogImageUrl: settings.ogImageUrl,
            seoTitle: pickLocalized(settings.seoTitle, lang),
            seoDescription: pickLocalized(settings.seoDescription, lang),
            footerText: pickLocalized(settings.footerText, lang),
            socialLinks: settings.socialLinks,
            uiLabels,
          }
        : null,
      theme: theme
        ? {
            activePreset: theme.activePreset,
            lightTokens: theme.lightTokens,
            darkTokens: theme.darkTokens,
          }
        : null,
      sections: sections.map((s) => ({
        key: s.key,
        isVisible: s.isVisible,
        order: s.order,
        navLabel: pickLocalized(s.navLabel, lang),
        eyebrow: pickLocalized(s.eyebrow, lang),
        heading: pickLocalized(s.heading, lang),
        subheading: pickLocalized(s.subheading, lang),
      })),
      hero: hero
        ? {
            badge: pickLocalized(hero.badge, lang),
            title: pickLocalized(hero.title, lang),
            subtitle: pickLocalized(hero.subtitle, lang),
            codeCard: hero.codeCard,
            stats: heroStats,
            ctaPrimary: pickLocalized(hero.ctaPrimary, lang),
            ctaSecondary: pickLocalized(hero.ctaSecondary, lang),
          }
        : null,
      about: about
        ? {
            title: pickLocalized(about.title, lang),
            bio: pickLocalized(about.bio, lang),
            avatarUrl: about.avatarUrl,
            highlights: aboutHighlights,
          }
        : null,
      projects: projects.map((p) => this.localizeProject(p, lang, false)),
      services: services.map((s) => ({
        id: s.id,
        title: pickLocalized(s.title, lang),
        description: pickLocalized(s.description, lang),
        icon: s.icon,
        order: s.order,
      })),
      experience: experience.map((e) => ({
        id: e.id,
        company: e.company,
        role: pickLocalized(e.role, lang),
        description: pickLocalized(e.description, lang),
        startDate: e.startDate,
        endDate: e.endDate,
        isCurrent: e.isCurrent,
        location: pickLocalized(e.location, lang),
        order: e.order,
      })),
      skills,
      testimonials: testimonials.map((t) => ({
        id: t.id,
        authorName: t.authorName,
        authorRole: pickLocalized(t.authorRole, lang),
        avatarUrl: t.avatarUrl,
        content: pickLocalized(t.content, lang),
        rating: t.rating,
        order: t.order,
      })),
      latestPosts: latestPosts.map((p) => this.localizePost(p, lang, false)),
      cvs,
    };
  }

  async getProjects(langRaw?: string) {
    const lang = resolveLang(langRaw);
    const items = await this.prisma.project.findMany({
      where: { isPublished: true },
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    });
    return items.map((p) => this.localizeProject(p, lang, false));
  }

  async getProjectBySlug(slug: string, langRaw?: string, allowDraft = false) {
    const lang = resolveLang(langRaw);
    const project = await this.prisma.project.findUnique({ where: { slug } });

    if (!project) {
      const redirect = await this.prisma.slugRedirect.findUnique({
        where: {
          entityType_oldSlug: {
            entityType: RedirectEntityType.PROJECT,
            oldSlug: slug,
          },
        },
      });
      if (redirect) {
        return { redirectTo: redirect.newSlug };
      }
      throw new NotFoundException('Loyiha topilmadi');
    }

    if (!project.isPublished && !allowDraft) {
      throw new NotFoundException('Loyiha topilmadi');
    }

    return { project: this.localizeProject(project, lang, true) };
  }

  async getBlogPosts(langRaw?: string) {
    const lang = resolveLang(langRaw);
    const posts = await this.prisma.blogPost.findMany({
      where: { isPublished: true },
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
    });
    return posts.map((p) => this.localizePost(p, lang, false));
  }

  async getBlogPostBySlug(slug: string, langRaw?: string, allowDraft = false) {
    const lang = resolveLang(langRaw);
    const post = await this.prisma.blogPost.findUnique({ where: { slug } });

    if (!post) {
      const redirect = await this.prisma.slugRedirect.findUnique({
        where: {
          entityType_oldSlug: {
            entityType: RedirectEntityType.BLOG,
            oldSlug: slug,
          },
        },
      });
      if (redirect) {
        return { redirectTo: redirect.newSlug };
      }
      throw new NotFoundException('Maqola topilmadi');
    }

    if (!post.isPublished && !allowDraft) {
      throw new NotFoundException('Maqola topilmadi');
    }

    return { post: this.localizePost(post, lang, true) };
  }
}
