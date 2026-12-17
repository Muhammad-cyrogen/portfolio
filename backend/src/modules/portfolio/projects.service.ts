import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { RedirectEntityType, type Prisma } from '@prisma/client';
import { sanitizeMultilingualHtml } from '../../common/utils/sanitize.util.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { RevalidateService } from '../revalidate/revalidate.service.js';

@Injectable()
export class ProjectsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly revalidate: RevalidateService,
  ) {}

  findAllAdmin() {
    return this.prisma.project.findMany({ orderBy: [{ order: 'asc' }, { createdAt: 'desc' }] });
  }

  async findOneAdmin(id: string) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundException('Loyiha topilmadi');
    return project;
  }

  async create(data: Record<string, unknown>) {
    const slug = String(data.slug || '').trim().toLowerCase();
    if (!slug) throw new BadRequestException('Slug kiritilishi shart');

    const count = await this.prisma.project.count();
    const created = await this.prisma.project.create({
      data: {
        slug,
        title: (data.title as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        shortDesc: (data.shortDesc as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        caseStudy: sanitizeMultilingualHtml(data.caseStudy as Record<string, unknown>),
        coverImage: (data.coverImage as string) || null,
        gallery: Array.isArray(data.gallery) ? (data.gallery as string[]) : [],
        techStack: Array.isArray(data.techStack) ? (data.techStack as string[]) : [],
        category: String(data.category || 'web'),
        liveUrl: (data.liveUrl as string) || null,
        githubUrl: (data.githubUrl as string) || null,
        isFeatured: Boolean(data.isFeatured),
        isPublished: data.isPublished !== false,
        order: typeof data.order === 'number' ? data.order : count + 1,
      },
    });

    void this.revalidate.revalidateTags(['portfolio', 'projects']);
    return created;
  }

  async update(id: string, data: Record<string, unknown>) {
    const existing = await this.findOneAdmin(id);
    const newSlug =
      typeof data.slug === 'string' && data.slug.trim()
        ? data.slug.trim().toLowerCase()
        : existing.slug;

    const updated = await this.prisma.$transaction(async (tx) => {
      if (newSlug !== existing.slug && existing.isPublished) {
        await tx.slugRedirect.upsert({
          where: {
            entityType_oldSlug: {
              entityType: RedirectEntityType.PROJECT,
              oldSlug: existing.slug,
            },
          },
          update: { newSlug },
          create: {
            entityType: RedirectEntityType.PROJECT,
            oldSlug: existing.slug,
            newSlug,
          },
        });
      }

      return tx.project.update({
        where: { id },
        data: {
          slug: newSlug,
          ...(data.title !== undefined ? { title: data.title as Prisma.InputJsonValue } : {}),
          ...(data.shortDesc !== undefined ? { shortDesc: data.shortDesc as Prisma.InputJsonValue } : {}),
          ...(data.caseStudy !== undefined
            ? { caseStudy: sanitizeMultilingualHtml(data.caseStudy as Record<string, unknown>) }
            : {}),
          ...(data.coverImage !== undefined ? { coverImage: (data.coverImage as string) || null } : {}),
          ...(Array.isArray(data.gallery) ? { gallery: data.gallery as string[] } : {}),
          ...(Array.isArray(data.techStack) ? { techStack: data.techStack as string[] } : {}),
          ...(typeof data.category === 'string' ? { category: data.category } : {}),
          ...(data.liveUrl !== undefined ? { liveUrl: (data.liveUrl as string) || null } : {}),
          ...(data.githubUrl !== undefined ? { githubUrl: (data.githubUrl as string) || null } : {}),
          ...(typeof data.isFeatured === 'boolean' ? { isFeatured: data.isFeatured } : {}),
          ...(typeof data.isPublished === 'boolean' ? { isPublished: data.isPublished } : {}),
          ...(typeof data.order === 'number' ? { order: data.order } : {}),
        },
      });
    });

    void this.revalidate.revalidateTags(['portfolio', 'projects', `project:${newSlug}`]);
    return updated;
  }

  async reorder(ids: string[]) {
    await this.prisma.$transaction(
      ids.map((id, idx) =>
        this.prisma.project.update({ where: { id }, data: { order: idx + 1 } }),
      ),
    );
    void this.revalidate.revalidateTags(['portfolio', 'projects']);
    return this.findAllAdmin();
  }

  async remove(id: string) {
    await this.findOneAdmin(id);
    await this.prisma.project.delete({ where: { id } });
    void this.revalidate.revalidateTags(['portfolio', 'projects']);
    return { deleted: true, id };
  }
}
