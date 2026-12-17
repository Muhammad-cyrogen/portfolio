import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { ContactStatus } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CreateContactDto, UpdateContactStatusDto } from './contact.dto.js';
import { ContactService } from './contact.service.js';

@Controller()
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post('public/contact')
  @HttpCode(HttpStatus.CREATED)
  @Throttle({ default: { ttl: 15 * 60 * 1000, limit: 5 } })
  submit(@Body() dto: CreateContactDto) {
    return this.contactService.submitPublic(dto);
  }

  @Get('admin/contact')
  @UseGuards(JwtAuthGuard)
  findAll(@Query('status') status?: ContactStatus) {
    return this.contactService.findAllAdmin(status);
  }

  @Patch('admin/contact/:id/status')
  @UseGuards(JwtAuthGuard)
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateContactStatusDto,
  ) {
    return this.contactService.updateStatus(id, dto.status);
  }

  @Post('admin/contact/:id/resend-telegram')
  @UseGuards(JwtAuthGuard)
  resendTelegram(@Param('id') id: string) {
    return this.contactService.deliverToTelegram(id);
  }

  @Delete('admin/contact/:id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.contactService.remove(id);
  }
}
