import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { RedirectEntityType, type Prisma } from '@prisma/client';
import { sanitizeMultilingualHtml } from '../../common/utils/sanitize.util.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { RevalidateService } from '../revalidate/revalidate.service.js';

@Injectable()
export class BlogService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly revalidate: RevalidateService,
  ) {}

  findAllAdmin() {
    return this.prisma.blogPost.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async findOneAdmin(id: string) {
    const post = await this.prisma.blogPost.findUnique({ where: { id } });
    if (!post) throw new NotFoundException('Maqola topilmadi');
    return post;
  }

  async create(data: Record<string, unknown>) {
    const slug = String(data.slug || '').trim().toLowerCase();
    if (!slug) throw new BadRequestException('Slug kiritilishi shart');

    const isPublished = Boolean(data.isPublished);
    const created = await this.prisma.blogPost.create({
      data: {
        slug,
        title: (data.title as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        excerpt: (data.excerpt as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        content: sanitizeMultilingualHtml(data.content as Record<string, unknown>),
        coverImage: (data.coverImage as string) || null,
        tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
        readingTime: typeof data.readingTime === 'number' ? data.readingTime : 3,
        isPublished,
        publishedAt: isPublished ? new Date() : null,
      },
    });

    void this.revalidate.revalidateTags(['portfolio', 'blog']);
    return created;
  }

  async update(id: string, data: Record<string, unknown>) {
    const existing = await this.findOneAdmin(id);
    const newSlug =
      typeof data.slug === 'string' && data.slug.trim()
        ? data.slug.trim().toLowerCase()
        : existing.slug;

    const nextPublished =
      typeof data.isPublished === 'boolean'
        ? data.isPublished
        : existing.isPublished;

    const updated = await this.prisma.$transaction(async (tx) => {
      if (newSlug !== existing.slug && existing.isPublished) {
        await tx.slugRedirect.upsert({
          where: {
            entityType_oldSlug: {
              entityType: RedirectEntityType.BLOG,
              oldSlug: existing.slug,
            },
          },
          update: { newSlug },
          create: {
            entityType: RedirectEntityType.BLOG,
            oldSlug: existing.slug,
            newSlug,
          },
        });
      }

      return tx.blogPost.update({
        where: { id },
        data: {
          slug: newSlug,
          ...(data.title !== undefined ? { title: data.title as Prisma.InputJsonValue } : {}),
          ...(data.excerpt !== undefined ? { excerpt: data.excerpt as Prisma.InputJsonValue } : {}),
          ...(data.content !== undefined
            ? { content: sanitizeMultilingualHtml(data.content as Record<string, unknown>) }
            : {}),
          ...(data.coverImage !== undefined ? { coverImage: (data.coverImage as string) || null } : {}),
          ...(Array.isArray(data.tags) ? { tags: data.tags as string[] } : {}),
          ...(typeof data.readingTime === 'number' ? { readingTime: data.readingTime } : {}),
          isPublished: nextPublished,
          publishedAt:
            nextPublished && !existing.publishedAt
              ? new Date()
              : existing.publishedAt,
        },
      });
    });

    void this.revalidate.revalidateTags(['portfolio', 'blog', `blog:${newSlug}`]);
    return updated;
  }

  async remove(id: string) {
    await this.findOneAdmin(id);
    await this.prisma.blogPost.delete({ where: { id } });
    void this.revalidate.revalidateTags(['portfolio', 'blog']);
    return { deleted: true, id };
  }
}
