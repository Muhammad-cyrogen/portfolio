import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import {
  decryptSecret,
  encryptSecret,
  maskSecret,
} from '../../common/utils/crypto.util.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { RevalidateService } from '../revalidate/revalidate.service.js';
import { TelegramService } from './telegram.service.js';

export const DEFAULT_DARK_TOKENS = {
  '--bg-primary': '#090D0C',
  '--bg-secondary': '#0D1412',
  '--bg-surface': '#121B18',
  '--bg-card': 'rgba(18, 27, 24, 0.72)',
  '--bg-elevated': '#1A2623',
  '--border-color': 'rgba(52, 211, 153, 0.14)',
  '--border-strong': 'rgba(52, 211, 153, 0.32)',
  '--text-primary': '#E6F0EC',
  '--text-secondary': '#9FB3AC',
  '--text-muted': '#6B827A',
  '--accent-primary': '#10B981',
  '--accent-bright': '#34D399',
  '--accent-tertiary': '#4DD0E1',
};

export const DEFAULT_LIGHT_TOKENS = {
  '--bg-primary': '#F4F8F7',
  '--bg-secondary': '#EAF2EF',
  '--bg-surface': '#FFFFFF',
  '--bg-card': 'rgba(255, 255, 255, 0.85)',
  '--bg-elevated': '#FFFFFF',
  '--border-color': 'rgba(0, 108, 73, 0.14)',
  '--border-strong': 'rgba(0, 108, 73, 0.3)',
  '--text-primary': '#0D1B17',
  '--text-secondary': '#406657',
  '--text-muted': '#5F7D72',
  '--accent-primary': '#006C49',
  '--accent-bright': '#10B981',
  '--accent-tertiary': '#0E7490',
};

@Injectable()
export class SettingsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly revalidate: RevalidateService,
    private readonly telegram: TelegramService,
  ) {}

  async getSiteSettings() {
    const settings = await this.prisma.siteSettings.findUnique({
      where: { id: 'singleton' },
    });
    if (!settings) return null;

    let maskedToken: string | null = null;
    if (settings.telegramBotTokenEnc) {
      try {
        maskedToken = maskSecret(decryptSecret(settings.telegramBotTokenEnc));
      } catch {
        maskedToken = '••••••••';
      }
    }

    const { telegramBotTokenEnc: _hidden, ...safe } = settings;
    return {
      ...safe,
      telegramBotTokenMasked: maskedToken,
      hasTelegramToken: Boolean(settings.telegramBotTokenEnc),
    };
  }

  async updateSiteSettings(data: Record<string, unknown>) {
    const updateData: Prisma.SiteSettingsUpdateInput = {};

    if (typeof data.siteName === 'string') updateData.siteName = data.siteName;
    if (data.logoUrl !== undefined) updateData.logoUrl = data.logoUrl as string | null;
    if (data.faviconUrl !== undefined) updateData.faviconUrl = data.faviconUrl as string | null;
    if (data.ogImageUrl !== undefined) updateData.ogImageUrl = data.ogImageUrl as string | null;
    if (data.seoTitle !== undefined) updateData.seoTitle = data.seoTitle as Prisma.InputJsonValue;
    if (data.seoDescription !== undefined) updateData.seoDescription = data.seoDescription as Prisma.InputJsonValue;
    if (data.footerText !== undefined) updateData.footerText = data.footerText as Prisma.InputJsonValue;
    if (data.socialLinks !== undefined) updateData.socialLinks = data.socialLinks as Prisma.InputJsonValue;
    if (data.uiLabels !== undefined) updateData.uiLabels = data.uiLabels as Prisma.InputJsonValue;
    if (data.telegramChatId !== undefined) updateData.telegramChatId = data.telegramChatId as string | null;
    if (typeof data.telegramEnabled === 'boolean') updateData.telegramEnabled = data.telegramEnabled;

    if (typeof data.telegramBotToken === 'string' && data.telegramBotToken.trim().length > 0) {
      updateData.telegramBotTokenEnc = encryptSecret(data.telegramBotToken.trim());
    }

    await this.prisma.siteSettings.upsert({
      where: { id: 'singleton' },
      update: updateData,
      create: {
        id: 'singleton',
        siteName: (data.siteName as string) || 'Muhammadyusuf',
        seoTitle: (data.seoTitle as Prisma.InputJsonValue) || { uz: 'Muhammadyusuf', ru: 'Muhammadyusuf', en: 'Muhammadyusuf' },
        seoDescription: (data.seoDescription as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        footerText: (data.footerText as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        socialLinks: (data.socialLinks as Prisma.InputJsonValue) || [],
        telegramChatId: (data.telegramChatId as string) || null,
        telegramEnabled: Boolean(data.telegramEnabled),
        telegramBotTokenEnc:
          typeof data.telegramBotToken === 'string' && data.telegramBotToken.trim()
            ? encryptSecret(data.telegramBotToken.trim())
            : null,
      },
    });

    void this.revalidate.revalidateTags(['portfolio', 'settings']);
    return this.getSiteSettings();
  }

  async sendTelegramTest() {
    const settings = await this.prisma.siteSettings.findUnique({
      where: { id: 'singleton' },
    });
    if (!settings?.telegramBotTokenEnc || !settings.telegramChatId) {
      throw new BadRequestException(
        'Avval Telegram Bot Token va Chat ID ni saqlang',
      );
    }
    const token = decryptSecret(settings.telegramBotTokenEnc);
    const result = await this.telegram.sendRaw(
      token,
      settings.telegramChatId,
      '✅ <b>Portfolio Admin Panel</b>\nTelegram Bot muvaffaqiyatli ulandi!',
    );
    if (!result.sent) {
      throw new BadRequestException(
        result.error || 'Telegram test xabarini yuborishda xatolik',
      );
    }
    return { success: true };
  }

  // Theme
  async getTheme() {
    return this.prisma.themeConfig.findUnique({ where: { id: 'singleton' } });
  }

  async updateTheme(data: {
    activePreset?: string;
    lightTokens?: Record<string, string>;
    darkTokens?: Record<string, string>;
  }) {
    const updated = await this.prisma.themeConfig.upsert({
      where: { id: 'singleton' },
      update: {
        ...(data.activePreset ? { activePreset: data.activePreset } : {}),
        ...(data.lightTokens ? { lightTokens: data.lightTokens } : {}),
        ...(data.darkTokens ? { darkTokens: data.darkTokens } : {}),
      },
      create: {
        id: 'singleton',
        activePreset: data.activePreset || 'emerald-obsidian',
        lightTokens: data.lightTokens || DEFAULT_LIGHT_TOKENS,
        darkTokens: data.darkTokens || DEFAULT_DARK_TOKENS,
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'theme']);
    return updated;
  }

  async resetTheme() {
    const updated = await this.prisma.themeConfig.upsert({
      where: { id: 'singleton' },
      update: {
        activePreset: 'emerald-obsidian',
        lightTokens: DEFAULT_LIGHT_TOKENS,
        darkTokens: DEFAULT_DARK_TOKENS,
      },
      create: {
        id: 'singleton',
        activePreset: 'emerald-obsidian',
        lightTokens: DEFAULT_LIGHT_TOKENS,
        darkTokens: DEFAULT_DARK_TOKENS,
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'theme']);
    return updated;
  }

  // Sections
  async getSections() {
    return this.prisma.sectionConfig.findMany({ orderBy: { order: 'asc' } });
  }

  async updateSection(key: string, data: Record<string, unknown>) {
    const existing = await this.prisma.sectionConfig.findUnique({
      where: { key },
    });
    if (!existing) throw new NotFoundException(`Bo‘lim topilmadi: ${key}`);

    const updated = await this.prisma.sectionConfig.update({
      where: { key },
      data: {
        ...(data.navLabel !== undefined ? { navLabel: data.navLabel as Prisma.InputJsonValue } : {}),
        ...(data.eyebrow !== undefined ? { eyebrow: data.eyebrow as Prisma.InputJsonValue } : {}),
        ...(data.heading !== undefined ? { heading: data.heading as Prisma.InputJsonValue } : {}),
        ...(data.subheading !== undefined ? { subheading: data.subheading as Prisma.InputJsonValue } : {}),
        ...(typeof data.isVisible === 'boolean' ? { isVisible: data.isVisible } : {}),
        ...(typeof data.order === 'number' ? { order: data.order } : {}),
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'sections']);
    return updated;
  }

  async reorderSections(keys: string[]) {
    await this.prisma.$transaction(
      keys.map((key, index) =>
        this.prisma.sectionConfig.update({
          where: { key },
          data: { order: index + 1 },
        }),
      ),
    );
    void this.revalidate.revalidateTags(['portfolio', 'sections']);
    return this.getSections();
  }

  // Hero & About
  async getHero() {
    return this.prisma.heroContent.findUnique({ where: { id: 'singleton' } });
  }

  async updateHero(data: Record<string, unknown>) {
    const updated = await this.prisma.heroContent.update({
      where: { id: 'singleton' },
      data: {
        ...(data.badge !== undefined ? { badge: data.badge as Prisma.InputJsonValue } : {}),
        ...(data.title !== undefined ? { title: data.title as Prisma.InputJsonValue } : {}),
        ...(data.subtitle !== undefined ? { subtitle: data.subtitle as Prisma.InputJsonValue } : {}),
        ...(data.codeCard !== undefined ? { codeCard: data.codeCard as Prisma.InputJsonValue } : {}),
        ...(data.stats !== undefined ? { stats: data.stats as Prisma.InputJsonValue } : {}),
        ...(data.ctaPrimary !== undefined ? { ctaPrimary: data.ctaPrimary as Prisma.InputJsonValue } : {}),
        ...(data.ctaSecondary !== undefined ? { ctaSecondary: data.ctaSecondary as Prisma.InputJsonValue } : {}),
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'hero']);
    return updated;
  }

  async getAbout() {
    return this.prisma.aboutContent.findUnique({ where: { id: 'singleton' } });
  }

  async updateAbout(data: Record<string, unknown>) {
    const updated = await this.prisma.aboutContent.update({
      where: { id: 'singleton' },
      data: {
        ...(data.title !== undefined ? { title: data.title as Prisma.InputJsonValue } : {}),
        ...(data.bio !== undefined ? { bio: data.bio as Prisma.InputJsonValue } : {}),
        ...(data.avatarUrl !== undefined ? { avatarUrl: data.avatarUrl as string | null } : {}),
        ...(data.highlights !== undefined ? { highlights: data.highlights as Prisma.InputJsonValue } : {}),
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'about']);
    return updated;
  }

  /**
   * Exports all portfolio content as JSON backup (excludes admin password & encrypted Telegram token).
   */
  async exportBackup() {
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
      blogPosts,
      cvs,
      messages,
    ] = await Promise.all([
      this.getSiteSettings(),
      this.prisma.themeConfig.findUnique({ where: { id: 'singleton' } }),
      this.prisma.sectionConfig.findMany({ orderBy: { order: 'asc' } }),
      this.prisma.heroContent.findUnique({ where: { id: 'singleton' } }),
      this.prisma.aboutContent.findUnique({ where: { id: 'singleton' } }),
      this.prisma.project.findMany({ orderBy: { order: 'asc' } }),
      this.prisma.service.findMany({ orderBy: { order: 'asc' } }),
      this.prisma.experience.findMany({ orderBy: { order: 'asc' } }),
      this.prisma.skill.findMany({ orderBy: { order: 'asc' } }),
      this.prisma.testimonial.findMany({ orderBy: { order: 'asc' } }),
      this.prisma.blogPost.findMany({ orderBy: { createdAt: 'desc' } }),
      this.prisma.cvDocument.findMany({ orderBy: { lang: 'asc' } }),
      this.prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } }),
    ]);

    return {
      exportedAt: new Date().toISOString(),
      version: '1.1',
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
      blogPosts,
      cvs,
      messages,
    };
  }
}
