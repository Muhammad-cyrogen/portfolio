import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { AnalyticsEventType } from '@prisma/client';
import { resolveLang } from '../../common/utils/i18n.util.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { RevalidateService } from '../revalidate/revalidate.service.js';

@Injectable()
export class CvService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly revalidate: RevalidateService,
  ) {}

  findAllAdmin() {
    return this.prisma.cvDocument.findMany({ orderBy: { lang: 'asc' } });
  }

  async upsert(langRaw: string, fileUrl: string, fileName: string) {
    const lang = resolveLang(langRaw);
    if (!fileUrl) throw new BadRequestException('CV fayl URL kiritilishi shart');

    const doc = await this.prisma.cvDocument.upsert({
      where: { lang },
      update: { fileUrl, fileName: fileName || `CV-${lang.toUpperCase()}.pdf` },
      create: { lang, fileUrl, fileName: fileName || `CV-${lang.toUpperCase()}.pdf` },
    });

    void this.revalidate.revalidateTags(['portfolio', 'cv']);
    return doc;
  }

  async remove(langRaw: string) {
    const lang = resolveLang(langRaw);
    const existing = await this.prisma.cvDocument.findUnique({ where: { lang } });
    if (!existing) throw new NotFoundException('CV topilmadi');
    await this.prisma.cvDocument.delete({ where: { lang } });
    void this.revalidate.revalidateTags(['portfolio', 'cv']);
    return { deleted: true, lang };
  }

  async recordDownload(langRaw: string, visitorHash: string) {
    const lang = resolveLang(langRaw);
    let doc = await this.prisma.cvDocument.findUnique({ where: { lang } });
    if (!doc && lang !== 'uz') {
      doc = await this.prisma.cvDocument.findUnique({ where: { lang: 'uz' } });
    }
    if (!doc) throw new NotFoundException('CV fayl yuklanmagan');

    await this.prisma.$transaction([
      this.prisma.cvDocument.update({
        where: { id: doc.id },
        data: { downloadsCount: { increment: 1 } },
      }),
      this.prisma.analyticsEvent.create({
        data: {
          type: AnalyticsEventType.CV_DOWNLOAD,
          targetSlug: doc.lang,
          path: `/api/public/cv/${doc.lang}/download`,
          visitorHash,
        },
      }),
    ]);

    return doc;
  }
}
