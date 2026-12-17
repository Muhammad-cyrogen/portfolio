import { Injectable, Logger } from '@nestjs/common';
import { decryptSecret } from '../../common/utils/crypto.util.js';
import { PrismaService } from '../../prisma/prisma.service.js';

export interface TelegramSendResult {
  sent: boolean;
  error?: string;
}

@Injectable()
export class TelegramService {
  private readonly logger = new Logger(TelegramService.name);

  constructor(private readonly prisma: PrismaService) {}

  async sendMessage(text: string): Promise<TelegramSendResult> {
    const settings = await this.prisma.siteSettings.findUnique({
      where: { id: 'singleton' },
      select: {
        telegramBotTokenEnc: true,
        telegramChatId: true,
        telegramEnabled: true,
      },
    });

    if (!settings?.telegramEnabled) {
      return { sent: false, error: 'Telegram bildirishnomalari o‘chirilgan' };
    }

    if (!settings.telegramBotTokenEnc || !settings.telegramChatId) {
      return { sent: false, error: 'Bot Token yoki Chat ID kiritilmagan' };
    }

    let token: string;
    try {
      token = decryptSecret(settings.telegramBotTokenEnc);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Token shifrini ochishda xatolik';
      this.logger.error(`Failed to decrypt Telegram bot token: ${msg}`);
      return { sent: false, error: msg };
    }

    return this.sendRaw(token, settings.telegramChatId, text);
  }

  async sendRaw(
    botToken: string,
    chatId: string,
    text: string,
  ): Promise<TelegramSendResult> {
    try {
      const res = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
          }),
          signal: AbortSignal.timeout(8000),
        },
      );

      const data = (await res.json()) as { ok?: boolean; description?: string };
      if (!res.ok || !data.ok) {
        return {
          sent: false,
          error: data.description || `Telegram API HTTP ${res.status}`,
        };
      }

      return { sent: true };
    } catch (err) {
      return {
        sent: false,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }
}
