import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import sharp from 'sharp';
import { PrismaService } from '../../prisma/prisma.service.js';

const ALLOWED_IMAGE_MIMES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/avif',
]);

const ALLOWED_PDF_MIME = 'application/pdf';
const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB

@Injectable()
export class MediaService {
  constructor(private readonly prisma: PrismaService) {}

  getUploadsDir(): string {
    return resolve(process.cwd(), process.env.UPLOADS_DIR || '../uploads');
  }

  async findAll() {
    return this.prisma.mediaFile.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async uploadFile(file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Fayl yuborilmadi');
    }

    const mime = file.mimetype.toLowerCase();
    const ext = extname(file.originalname).toLowerCase();

    // Explicitly block raw SVG uploads to prevent Stored XSS
    if (mime === 'image/svg+xml' || ext === '.svg') {
      throw new BadRequestException(
        'Xavfsizlik sababli xom SVG yuklash taqiqlangan. PNG/WebP yoki Lucide ikonka nomidan foydalaning.',
      );
    }

    const uploadsDir = this.getUploadsDir();
    await mkdir(uploadsDir, { recursive: true });

    let finalBuffer: Buffer;
    let finalMime: string;
    let finalFileName: string;

    if (ALLOWED_IMAGE_MIMES.has(mime)) {
      if (file.size > MAX_IMAGE_BYTES) {
        throw new BadRequestException('Rasm hajmi 10MB dan oshmasligi kerak');
      }

      finalBuffer = await sharp(file.buffer)
        .rotate()
        .resize({ width: 1920, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer();

      finalMime = 'image/webp';
      finalFileName = `${Date.now()}-${randomUUID().slice(0, 8)}.webp`;
    } else if (mime === ALLOWED_PDF_MIME && ext === '.pdf') {
      if (file.size > MAX_PDF_BYTES) {
        throw new BadRequestException('PDF hajmi 10MB dan oshmasligi kerak');
      }

      // Quick PDF magic bytes check ("%PDF-")
      if (file.buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
        throw new BadRequestException('Yaroqsiz PDF fayl');
      }

      finalBuffer = file.buffer;
      finalMime = ALLOWED_PDF_MIME;
      finalFileName = `${Date.now()}-${randomUUID().slice(0, 8)}.pdf`;
    } else {
      throw new BadRequestException(
        'Faqat PNG, JPG, WebP, AVIF rasmlar yoki PDF fayllar qabul qilinadi',
      );
    }

    const diskPath = join(uploadsDir, finalFileName);
    await writeFile(diskPath, finalBuffer);

    const url = `/uploads/${finalFileName}`;

    return this.prisma.mediaFile.create({
      data: {
        fileName: finalFileName,
        originalName: file.originalname,
        url,
        mimeType: finalMime,
        size: finalBuffer.length,
      },
    });
  }

  async remove(id: string) {
    const media = await this.prisma.mediaFile.findUnique({ where: { id } });
    if (!media) {
      throw new NotFoundException('Media fayl topilmadi');
    }

    const diskPath = join(this.getUploadsDir(), media.fileName);
    await unlink(diskPath).catch(() => undefined);

    await this.prisma.mediaFile.delete({ where: { id } });
    return { deleted: true, id };
  }

  /**
   * Collects all media URLs currently referenced in the database.
   */
  private async getReferencedUrls(): Promise<Set<string>> {
    const [settings, about, projects, testimonials, posts, cvs] =
      await Promise.all([
        this.prisma.siteSettings.findUnique({ where: { id: 'singleton' } }),
        this.prisma.aboutContent.findUnique({ where: { id: 'singleton' } }),
        this.prisma.project.findMany({
          select: { coverImage: true, gallery: true, caseStudy: true },
        }),
        this.prisma.testimonial.findMany({ select: { avatarUrl: true } }),
        this.prisma.blogPost.findMany({
          select: { coverImage: true, content: true },
        }),
        this.prisma.cvDocument.findMany({ select: { fileUrl: true } }),
      ]);

    const referenced = new Set<string>();
    const addIfPresent = (val?: string | null) => {
      if (val) referenced.add(val);
    };

    const extractUploadUrlsFromText = (obj: unknown) => {
      const serialized = JSON.stringify(obj ?? '');
      const matches = serialized.match(/\/uploads\/[a-zA-Z0-9._-]+/g);
      if (matches) {
        for (const m of matches) referenced.add(m);
      }
    };

    if (settings) {
      addIfPresent(settings.logoUrl);
      addIfPresent(settings.faviconUrl);
      addIfPresent(settings.ogImageUrl);
    }
    if (about) {
      addIfPresent(about.avatarUrl);
    }
    for (const p of projects) {
      addIfPresent(p.coverImage);
      for (const g of p.gallery) addIfPresent(g);
      extractUploadUrlsFromText(p.caseStudy);
    }
    for (const t of testimonials) {
      addIfPresent(t.avatarUrl);
    }
    for (const b of posts) {
      addIfPresent(b.coverImage);
      extractUploadUrlsFromText(b.content);
    }
    for (const c of cvs) {
      addIfPresent(c.fileUrl);
    }

    return referenced;
  }

  async findOrphans() {
    const [allFiles, referenced] = await Promise.all([
      this.prisma.mediaFile.findMany({ orderBy: { createdAt: 'desc' } }),
      this.getReferencedUrls(),
    ]);

    return allFiles.filter((file) => !referenced.has(file.url));
  }

  async deleteOrphans() {
    const orphans = await this.findOrphans();
    const uploadsDir = this.getUploadsDir();

    for (const file of orphans) {
      await unlink(join(uploadsDir, file.fileName)).catch(() => undefined);
    }

    if (orphans.length > 0) {
      await this.prisma.mediaFile.deleteMany({
        where: { id: { in: orphans.map((f) => f.id) } },
      });
    }

    return {
      deletedCount: orphans.length,
      deletedFiles: orphans.map((f) => f.fileName),
    };
  }
}
