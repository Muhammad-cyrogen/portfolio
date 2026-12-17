import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Put,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { createHash } from 'node:crypto';
import type { Request, Response } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CvService } from './cv.service.js';

@Controller()
export class CvController {
  constructor(private readonly cvService: CvService) {}

  @Get('admin/cv')
  @UseGuards(JwtAuthGuard)
  findAllAdmin() {
    return this.cvService.findAllAdmin();
  }

  @Put('admin/cv/:lang')
  @UseGuards(JwtAuthGuard)
  upsert(
    @Param('lang') lang: string,
    @Body() body: { fileUrl: string; fileName?: string },
  ) {
    return this.cvService.upsert(lang, body.fileUrl, body.fileName || '');
  }

  @Delete('admin/cv/:lang')
  @UseGuards(JwtAuthGuard)
  remove(@Param('lang') lang: string) {
    return this.cvService.remove(lang);
  }

  @Get('public/cv/:lang/download')
  async download(
    @Param('lang') lang: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const ip = req.ip || 'unknown';
    const ua = req.headers['user-agent'] || '';
    const visitorHash = createHash('sha256')
      .update(`${ip}:${ua}:${new Date().toISOString().slice(0, 10)}`)
      .digest('hex')
      .slice(0, 24);

    const doc = await this.cvService.recordDownload(lang, visitorHash);
    res.redirect(302, doc.fileUrl);
  }
}
