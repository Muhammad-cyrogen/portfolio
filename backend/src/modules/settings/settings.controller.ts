import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { SettingsService } from './settings.service.js';

@Controller('admin')
@UseGuards(JwtAuthGuard)
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get('settings')
  getSiteSettings() {
    return this.settingsService.getSiteSettings();
  }

  @Patch('settings')
  updateSiteSettings(@Body() body: Record<string, unknown>) {
    return this.settingsService.updateSiteSettings(body);
  }

  @Post('settings/telegram/test')
  sendTelegramTest() {
    return this.settingsService.sendTelegramTest();
  }

  @Get('theme')
  getTheme() {
    return this.settingsService.getTheme();
  }

  @Patch('theme')
  updateTheme(
    @Body()
    body: {
      activePreset?: string;
      lightTokens?: Record<string, string>;
      darkTokens?: Record<string, string>;
    },
  ) {
    return this.settingsService.updateTheme(body);
  }

  @Post('theme/reset')
  resetTheme() {
    return this.settingsService.resetTheme();
  }

  @Get('sections')
  getSections() {
    return this.settingsService.getSections();
  }

  @Patch('sections/reorder')
  reorderSections(@Body() body: { keys: string[] }) {
    return this.settingsService.reorderSections(body.keys || []);
  }

  @Patch('sections/:key')
  updateSection(
    @Param('key') key: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.settingsService.updateSection(key, body);
  }

  @Get('hero')
  getHero() {
    return this.settingsService.getHero();
  }

  @Patch('hero')
  updateHero(@Body() body: Record<string, unknown>) {
    return this.settingsService.updateHero(body);
  }

  @Get('about')
  getAbout() {
    return this.settingsService.getAbout();
  }

  @Patch('about')
  updateAbout(@Body() body: Record<string, unknown>) {
    return this.settingsService.updateAbout(body);
  }

  @Get('backup')
  exportBackup() {
    return this.settingsService.exportBackup();
  }
}
