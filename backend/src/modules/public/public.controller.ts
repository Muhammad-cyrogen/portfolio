import { Controller, Get, Param, Query, Req } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import type { AdminJwtPayload } from '../auth/jwt-auth.guard.js';
import { PublicService } from './public.service.js';

@Controller('public')
export class PublicController {
  constructor(
    private readonly publicService: PublicService,
    private readonly jwtService: JwtService,
  ) {}

  private async isAdminRequest(req: Request): Promise<boolean> {
    const token = req.cookies?.access_token as string | undefined;
    if (!token) return false;
    try {
      const payload = await this.jwtService.verifyAsync<AdminJwtPayload>(
        token,
        {
          secret:
            process.env.JWT_ACCESS_SECRET ||
            'dev_access_secret_change_in_production',
        },
      );
      return payload.type === 'access' && payload.role === 'admin';
    } catch {
      return false;
    }
  }

  @Get('bootstrap')
  bootstrap(@Query('lang') lang?: string) {
    return this.publicService.getBootstrap(lang);
  }

  @Get('projects')
  getProjects(@Query('lang') lang?: string) {
    return this.publicService.getProjects(lang);
  }

  @Get('projects/:slug')
  async getProjectBySlug(
    @Param('slug') slug: string,
    @Query('lang') lang: string | undefined,
    @Query('preview') preview: string | undefined,
    @Req() req: Request,
  ) {
    const allowDraft =
      preview === '1' || preview === 'true'
        ? await this.isAdminRequest(req)
        : false;
    return this.publicService.getProjectBySlug(slug, lang, allowDraft);
  }

  @Get('blog')
  getBlogPosts(@Query('lang') lang?: string) {
    return this.publicService.getBlogPosts(lang);
  }

  @Get('blog/:slug')
  async getBlogPostBySlug(
    @Param('slug') slug: string,
    @Query('lang') lang: string | undefined,
    @Query('preview') preview: string | undefined,
    @Req() req: Request,
  ) {
    const allowDraft =
      preview === '1' || preview === 'true'
        ? await this.isAdminRequest(req)
        : false;
    return this.publicService.getBlogPostBySlug(slug, lang, allowDraft);
  }
}
