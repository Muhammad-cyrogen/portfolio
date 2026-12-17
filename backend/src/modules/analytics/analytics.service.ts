import { Injectable } from '@nestjs/common';
import { AnalyticsEventType, ContactStatus } from '@prisma/client';
import { createHash } from 'node:crypto';
import { PrismaService } from '../../prisma/prisma.service.js';

const BOT_UA_REGEX =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|lighthouse|headlesschrome|puppeteer|playwright|ahrefs|semrush|yandex|googlebot|duckduckbot|curl|wget|python-requests/i;

const DEDUP_WINDOW_MS = 30 * 60 * 1000; // 30 minutes

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  isBot(userAgent?: string): boolean {
    if (!userAgent || userAgent.trim().length < 8) return true;
    return BOT_UA_REGEX.test(userAgent);
  }

  buildVisitorHash(ip: string, userAgent: string): string {
    const daySalt = new Date().toISOString().slice(0, 10);
    return createHash('sha256')
      .update(`${ip}:${userAgent}:${daySalt}`)
      .digest('hex')
      .slice(0, 24);
  }

  async track(params: {
    type: AnalyticsEventType;
    path: string;
    targetSlug?: string;
    ip: string;
    userAgent?: string;
  }) {
    if (this.isBot(params.userAgent)) {
      return { tracked: false, reason: 'bot_filtered' };
    }

    const visitorHash = this.buildVisitorHash(
      params.ip,
      params.userAgent || '',
    );
    const since = new Date(Date.now() - DEDUP_WINDOW_MS);

    const recent = await this.prisma.analyticsEvent.findFirst({
      where: {
        visitorHash,
        type: params.type,
        targetSlug: params.targetSlug || null,
        path: params.path,
        createdAt: { gte: since },
      },
      select: { id: true },
    });

    if (recent) {
      return { tracked: false, reason: 'deduplicated' };
    }

    await this.prisma.analyticsEvent.create({
      data: {
        type: params.type,
        targetSlug: params.targetSlug || null,
        path: params.path,
        visitorHash,
      },
    });

    if (params.type === AnalyticsEventType.PROJECT_VIEW && params.targetSlug) {
      await this.prisma.project
        .update({
          where: { slug: params.targetSlug },
          data: { viewsCount: { increment: 1 } },
        })
        .catch(() => undefined);
    } else if (
      params.type === AnalyticsEventType.BLOG_VIEW &&
      params.targetSlug
    ) {
      await this.prisma.blogPost
        .update({
          where: { slug: params.targetSlug },
          data: { viewsCount: { increment: 1 } },
        })
        .catch(() => undefined);
    }

    return { tracked: true };
  }

  async getSummary(range: '7d' | '30d' | 'all' = '30d') {
    const now = new Date();
    const startDate =
      range === '7d'
        ? new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        : range === '30d'
          ? new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
          : undefined;

    const dateFilter = startDate ? { createdAt: { gte: startDate } } : {};

    const [
      events,
      topProjects,
      topPosts,
      cvs,
      unreadMessages,
      totalMessages,
    ] = await Promise.all([
      this.prisma.analyticsEvent.findMany({
        where: dateFilter,
        select: { type: true, createdAt: true },
        orderBy: { createdAt: 'asc' },
      }),
      this.prisma.project.findMany({
        orderBy: { viewsCount: 'desc' },
        take: 5,
        select: { id: true, slug: true, title: true, viewsCount: true },
      }),
      this.prisma.blogPost.findMany({
        orderBy: { viewsCount: 'desc' },
        take: 5,
        select: { id: true, slug: true, title: true, viewsCount: true },
      }),
      this.prisma.cvDocument.findMany({
        select: { lang: true, downloadsCount: true },
      }),
      this.prisma.contactMessage.count({
        where: { status: ContactStatus.NEW },
      }),
      this.prisma.contactMessage.count(),
    ]);

    const dailyMap = new Map<string, { date: string; views: number; downloads: number }>();
    let pageViews = 0;
    let projectViews = 0;
    let blogViews = 0;
    let cvDownloads = 0;

    for (const ev of events) {
      const day = ev.createdAt.toISOString().slice(0, 10);
      const bucket = dailyMap.get(day) || { date: day, views: 0, downloads: 0 };

      if (ev.type === AnalyticsEventType.CV_DOWNLOAD) {
        cvDownloads++;
        bucket.downloads++;
      } else {
        bucket.views++;
        if (ev.type === AnalyticsEventType.PAGE_VIEW) pageViews++;
        if (ev.type === AnalyticsEventType.PROJECT_VIEW) projectViews++;
        if (ev.type === AnalyticsEventType.BLOG_VIEW) blogViews++;
      }
      dailyMap.set(day, bucket);
    }

    return {
      range,
      totals: {
        pageViews,
        projectViews,
        blogViews,
        cvDownloads,
        totalViews: pageViews + projectViews + blogViews,
        unreadMessages,
        totalMessages,
      },
      dailySeries: Array.from(dailyMap.values()),
      topProjects,
      topPosts,
      cvs,
    };
  }
}
