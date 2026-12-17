import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AnalyticsEventType } from '@prisma/client';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { AnalyticsService } from './analytics.service.js';

class TrackAnalyticsDto {
  @IsEnum(AnalyticsEventType)
  type!: AnalyticsEventType;

  @IsString()
  @IsNotEmpty()
  path!: string;

  @IsOptional()
  @IsString()
  targetSlug?: string;
}

@Controller()
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post('public/analytics/track')
  @HttpCode(HttpStatus.OK)
  track(@Body() dto: TrackAnalyticsDto, @Req() req: Request) {
    return this.analyticsService.track({
      type: dto.type,
      path: dto.path,
      targetSlug: dto.targetSlug,
      ip: req.ip || 'unknown',
      userAgent: req.headers['user-agent'],
    });
  }

  @Get('admin/analytics/summary')
  @UseGuards(JwtAuthGuard)
  summary(@Query('range') range?: '7d' | '30d' | 'all') {
    const valid = range === '7d' || range === '30d' || range === 'all' ? range : '30d';
    return this.analyticsService.getSummary(valid);
  }
}
