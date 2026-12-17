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
import { BlogService } from './blog.service.js';

@Controller('admin/blog')
@UseGuards(JwtAuthGuard)
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Get()
  findAll() {
    return this.blogService.findAllAdmin();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.blogService.findOneAdmin(id);
  }

  @Post()
  create(@Body() body: Record<string, unknown>) {
    return this.blogService.create(body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.blogService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.blogService.remove(id);
  }
}
