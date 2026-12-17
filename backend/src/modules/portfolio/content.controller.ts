import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { ContentService } from './content.service.js';

@Controller('admin')
@UseGuards(JwtAuthGuard)
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  // Services
  @Get('services')
  getServices() {
    return this.contentService.getServices();
  }

  @Post('services')
  createService(@Body() body: Record<string, unknown>) {
    return this.contentService.createService(body);
  }

  @Patch('services/reorder')
  reorderServices(@Body() body: { ids: string[] }) {
    return this.contentService.reorderServices(body.ids || []);
  }

  @Patch('services/:id')
  updateService(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.contentService.updateService(id, body);
  }

  @Delete('services/:id')
  deleteService(@Param('id') id: string) {
    return this.contentService.deleteService(id);
  }

  // Experience
  @Get('experience')
  getExperiences() {
    return this.contentService.getExperiences();
  }

  @Post('experience')
  createExperience(@Body() body: Record<string, unknown>) {
    return this.contentService.createExperience(body);
  }

  @Patch('experience/reorder')
  reorderExperiences(@Body() body: { ids: string[] }) {
    return this.contentService.reorderExperiences(body.ids || []);
  }

  @Patch('experience/:id')
  updateExperience(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.contentService.updateExperience(id, body);
  }

  @Delete('experience/:id')
  deleteExperience(@Param('id') id: string) {
    return this.contentService.deleteExperience(id);
  }

  // Skills
  @Get('skills')
  getSkills() {
    return this.contentService.getSkills();
  }

  @Post('skills')
  createSkill(@Body() body: Record<string, unknown>) {
    return this.contentService.createSkill(body);
  }

  @Patch('skills/reorder')
  reorderSkills(@Body() body: { ids: string[] }) {
    return this.contentService.reorderSkills(body.ids || []);
  }

  @Patch('skills/:id')
  updateSkill(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.contentService.updateSkill(id, body);
  }

  @Delete('skills/:id')
  deleteSkill(@Param('id') id: string) {
    return this.contentService.deleteSkill(id);
  }

  // Testimonials
  @Get('testimonials')
  getTestimonials() {
    return this.contentService.getTestimonials();
  }

  @Post('testimonials')
  createTestimonial(@Body() body: Record<string, unknown>) {
    return this.contentService.createTestimonial(body);
  }

  @Patch('testimonials/reorder')
  reorderTestimonials(@Body() body: { ids: string[] }) {
    return this.contentService.reorderTestimonials(body.ids || []);
  }

  @Patch('testimonials/:id')
  updateTestimonial(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.contentService.updateTestimonial(id, body);
  }

  @Delete('testimonials/:id')
  deleteTestimonial(@Param('id') id: string) {
    return this.contentService.deleteTestimonial(id);
  }
}
