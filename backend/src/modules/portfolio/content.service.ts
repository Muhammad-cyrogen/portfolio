import { Injectable, NotFoundException } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service.js';
import { RevalidateService } from '../revalidate/revalidate.service.js';

@Injectable()
export class ContentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly revalidate: RevalidateService,
  ) {}

  // ---------------- SERVICES ----------------
  getServices() {
    return this.prisma.service.findMany({ orderBy: { order: 'asc' } });
  }

  async createService(data: Record<string, unknown>) {
    const count = await this.prisma.service.count();
    const created = await this.prisma.service.create({
      data: {
        title: (data.title as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        description: (data.description as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        icon: String(data.icon || 'Code2'),
        isVisible: data.isVisible !== false,
        order: typeof data.order === 'number' ? data.order : count + 1,
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'services']);
    return created;
  }

  async updateService(id: string, data: Record<string, unknown>) {
    const updated = await this.prisma.service.update({
      where: { id },
      data: {
        ...(data.title !== undefined ? { title: data.title as Prisma.InputJsonValue } : {}),
        ...(data.description !== undefined ? { description: data.description as Prisma.InputJsonValue } : {}),
        ...(typeof data.icon === 'string' ? { icon: data.icon } : {}),
        ...(typeof data.isVisible === 'boolean' ? { isVisible: data.isVisible } : {}),
        ...(typeof data.order === 'number' ? { order: data.order } : {}),
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'services']);
    return updated;
  }

  async reorderServices(ids: string[]) {
    await this.prisma.$transaction(
      ids.map((id, idx) => this.prisma.service.update({ where: { id }, data: { order: idx + 1 } })),
    );
    void this.revalidate.revalidateTags(['portfolio', 'services']);
    return this.getServices();
  }

  async deleteService(id: string) {
    await this.prisma.service.delete({ where: { id } });
    void this.revalidate.revalidateTags(['portfolio', 'services']);
    return { deleted: true, id };
  }

  // ---------------- EXPERIENCE ----------------
  getExperiences() {
    return this.prisma.experience.findMany({ orderBy: { order: 'asc' } });
  }

  async createExperience(data: Record<string, unknown>) {
    const count = await this.prisma.experience.count();
    const created = await this.prisma.experience.create({
      data: {
        company: String(data.company || ''),
        role: (data.role as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        description: (data.description as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        startDate: new Date(String(data.startDate || new Date().toISOString())),
        endDate: data.endDate ? new Date(String(data.endDate)) : null,
        isCurrent: Boolean(data.isCurrent),
        location: (data.location as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        order: typeof data.order === 'number' ? data.order : count + 1,
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'experience']);
    return created;
  }

  async updateExperience(id: string, data: Record<string, unknown>) {
    const updated = await this.prisma.experience.update({
      where: { id },
      data: {
        ...(typeof data.company === 'string' ? { company: data.company } : {}),
        ...(data.role !== undefined ? { role: data.role as Prisma.InputJsonValue } : {}),
        ...(data.description !== undefined ? { description: data.description as Prisma.InputJsonValue } : {}),
        ...(data.startDate ? { startDate: new Date(String(data.startDate)) } : {}),
        ...(data.endDate !== undefined ? { endDate: data.endDate ? new Date(String(data.endDate)) : null } : {}),
        ...(typeof data.isCurrent === 'boolean' ? { isCurrent: data.isCurrent } : {}),
        ...(data.location !== undefined ? { location: data.location as Prisma.InputJsonValue } : {}),
        ...(typeof data.order === 'number' ? { order: data.order } : {}),
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'experience']);
    return updated;
  }

  async reorderExperiences(ids: string[]) {
    await this.prisma.$transaction(
      ids.map((id, idx) => this.prisma.experience.update({ where: { id }, data: { order: idx + 1 } })),
    );
    void this.revalidate.revalidateTags(['portfolio', 'experience']);
    return this.getExperiences();
  }

  async deleteExperience(id: string) {
    await this.prisma.experience.delete({ where: { id } });
    void this.revalidate.revalidateTags(['portfolio', 'experience']);
    return { deleted: true, id };
  }

  // ---------------- SKILLS ----------------
  getSkills() {
    return this.prisma.skill.findMany({ orderBy: { order: 'asc' } });
  }

  async createSkill(data: Record<string, unknown>) {
    const count = await this.prisma.skill.count();
    const created = await this.prisma.skill.create({
      data: {
        name: String(data.name || ''),
        category: String(data.category || 'frontend'),
        icon: String(data.icon || 'Code2'),
        level: typeof data.level === 'number' ? data.level : null,
        showInMarquee: data.showInMarquee !== false,
        order: typeof data.order === 'number' ? data.order : count + 1,
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'skills']);
    return created;
  }

  async updateSkill(id: string, data: Record<string, unknown>) {
    const updated = await this.prisma.skill.update({
      where: { id },
      data: {
        ...(typeof data.name === 'string' ? { name: data.name } : {}),
        ...(typeof data.category === 'string' ? { category: data.category } : {}),
        ...(typeof data.icon === 'string' ? { icon: data.icon } : {}),
        ...(data.level !== undefined ? { level: typeof data.level === 'number' ? data.level : null } : {}),
        ...(typeof data.showInMarquee === 'boolean' ? { showInMarquee: data.showInMarquee } : {}),
        ...(typeof data.order === 'number' ? { order: data.order } : {}),
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'skills']);
    return updated;
  }

  async reorderSkills(ids: string[]) {
    await this.prisma.$transaction(
      ids.map((id, idx) => this.prisma.skill.update({ where: { id }, data: { order: idx + 1 } })),
    );
    void this.revalidate.revalidateTags(['portfolio', 'skills']);
    return this.getSkills();
  }

  async deleteSkill(id: string) {
    await this.prisma.skill.delete({ where: { id } });
    void this.revalidate.revalidateTags(['portfolio', 'skills']);
    return { deleted: true, id };
  }

  // ---------------- TESTIMONIALS ----------------
  getTestimonials() {
    return this.prisma.testimonial.findMany({ orderBy: { order: 'asc' } });
  }

  async createTestimonial(data: Record<string, unknown>) {
    const count = await this.prisma.testimonial.count();
    const created = await this.prisma.testimonial.create({
      data: {
        authorName: String(data.authorName || ''),
        authorRole: (data.authorRole as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        avatarUrl: (data.avatarUrl as string) || null,
        content: (data.content as Prisma.InputJsonValue) || { uz: '', ru: '', en: '' },
        rating: typeof data.rating === 'number' ? Math.min(5, Math.max(1, data.rating)) : 5,
        isVisible: data.isVisible !== false,
        order: typeof data.order === 'number' ? data.order : count + 1,
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'testimonials']);
    return created;
  }

  async updateTestimonial(id: string, data: Record<string, unknown>) {
    const existing = await this.prisma.testimonial.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Fikr topilmadi');
    const updated = await this.prisma.testimonial.update({
      where: { id },
      data: {
        ...(typeof data.authorName === 'string' ? { authorName: data.authorName } : {}),
        ...(data.authorRole !== undefined ? { authorRole: data.authorRole as Prisma.InputJsonValue } : {}),
        ...(data.avatarUrl !== undefined ? { avatarUrl: (data.avatarUrl as string) || null } : {}),
        ...(data.content !== undefined ? { content: data.content as Prisma.InputJsonValue } : {}),
        ...(typeof data.rating === 'number' ? { rating: Math.min(5, Math.max(1, data.rating)) } : {}),
        ...(typeof data.isVisible === 'boolean' ? { isVisible: data.isVisible } : {}),
        ...(typeof data.order === 'number' ? { order: data.order } : {}),
      },
    });
    void this.revalidate.revalidateTags(['portfolio', 'testimonials']);
    return updated;
  }

  async reorderTestimonials(ids: string[]) {
    await this.prisma.$transaction(
      ids.map((id, idx) => this.prisma.testimonial.update({ where: { id }, data: { order: idx + 1 } })),
    );
    void this.revalidate.revalidateTags(['portfolio', 'testimonials']);
    return this.getTestimonials();
  }

  async deleteTestimonial(id: string) {
    await this.prisma.testimonial.delete({ where: { id } });
    void this.revalidate.revalidateTags(['portfolio', 'testimonials']);
    return { deleted: true, id };
  }
}
