import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Controller()
export class AppController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  getRoot() {
    return {
      message: 'Task Manager Backend API is running',
      health: '/health',
      databaseHealth: '/health/db',
      tasks: '/api/tasks',
    };
  }

  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      service: 'week2-task-manager-backend',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('health/db')
  async getDatabaseHealth() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;

      return {
        status: 'ok',
        database: 'connected',
      };
    } catch {
      return {
        status: 'error',
        database: 'not connected',
      };
    }
  }
}
