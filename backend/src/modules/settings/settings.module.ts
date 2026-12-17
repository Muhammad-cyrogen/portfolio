import { Global, Module } from '@nestjs/common';
import { SettingsController } from './settings.controller.js';
import { SettingsService } from './settings.service.js';
import { TelegramService } from './telegram.service.js';

@Global()
@Module({
  controllers: [SettingsController],
  providers: [SettingsService, TelegramService],
  exports: [SettingsService, TelegramService],
})
export class SettingsModule {}
