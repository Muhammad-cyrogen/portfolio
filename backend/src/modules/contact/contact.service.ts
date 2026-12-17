import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ContactStatus } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service.js';
import { TelegramService } from '../settings/telegram.service.js';
import type { CreateContactDto } from './contact.dto.js';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly telegram: TelegramService,
  ) {}

  private formatTelegramMessage(msg: {
    name: string;
    contact: string;
    subject: string | null;
    message: string;
  }): string {
    const lines = [
      '📩 <b>Yangi murojaat (Portfolio)</b>',
      '',
      `👤 <b>Ism:</b> ${escapeHtml(msg.name)}`,
      `📞 <b>Aloqa:</b> ${escapeHtml(msg.contact)}`,
    ];
    if (msg.subject) {
      lines.push(`📌 <b>Mavzu:</b> ${escapeHtml(msg.subject)}`);
    }
    lines.push('', `💬 <b>Xabar:</b>\n${escapeHtml(msg.message)}`);
    return lines.join('\n');
  }

  async submitPublic(dto: CreateContactDto) {
    // Honeypot check: silently accept without saving or notifying Telegram
    if (dto.website && dto.website.trim().length > 0) {
      return { success: true };
    }

    const saved = await this.prisma.contactMessage.create({
      data: {
        name: dto.name.trim(),
        contact: dto.contact.trim(),
        subject: dto.subject?.trim() || null,
        message: dto.message.trim(),
      },
    });

    // Non-blocking async Telegram delivery so contact submission never fails on Telegram downtime
    void this.deliverToTelegram(saved.id);

    return { success: true, id: saved.id };
  }

  async deliverToTelegram(id: string) {
    const msg = await this.prisma.contactMessage.findUnique({ where: { id } });
    if (!msg) throw new NotFoundException('Xabar topilmadi');

    const result = await this.telegram.sendMessage(
      this.formatTelegramMessage(msg),
    );

    const updated = await this.prisma.contactMessage.update({
      where: { id },
      data: {
        telegramSent: result.sent,
        telegramError: result.sent ? null : result.error || 'Noma’lum xatolik',
      },
    });

    if (!result.sent) {
      this.logger.warn(`Telegram delivery failed for message ${id}: ${result.error}`);
    }

    return updated;
  }

  findAllAdmin(status?: ContactStatus) {
    return this.prisma.contactMessage.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: string, status: ContactStatus) {
    const existing = await this.prisma.contactMessage.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Xabar topilmadi');
    return this.prisma.contactMessage.update({
      where: { id },
      data: { status },
    });
  }

  async remove(id: string) {
    const existing = await this.prisma.contactMessage.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Xabar topilmadi');
    await this.prisma.contactMessage.delete({ where: { id } });
    return { deleted: true, id };
  }
}
