import { Module } from '@nestjs/common';
import { BlogController } from './blog.controller.js';
import { BlogService } from './blog.service.js';
import { ContentController } from './content.controller.js';
import { ContentService } from './content.service.js';
import { CvController } from './cv.controller.js';
import { CvService } from './cv.service.js';
import { ProjectsController } from './projects.controller.js';
import { ProjectsService } from './projects.service.js';

@Module({
  controllers: [
    ProjectsController,
    BlogController,
    ContentController,
    CvController,
  ],
  providers: [ProjectsService, BlogService, ContentService, CvService],
  exports: [ProjectsService, BlogService, ContentService, CvService],
})
export class PortfolioModule {}
