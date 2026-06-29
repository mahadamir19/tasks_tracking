import {
  BadRequestException,
  ForbiddenException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import type { AuthUser } from '../auth/types/auth-user.type';
import { PrismaService } from '../prisma/prisma.service';
import {
  createTaskSchema,
  updateTaskSchema,
} from '../validators/taskValidator';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  private parseTaskId(id: string) {
    const taskId = Number(id);

    if (!Number.isInteger(taskId) || taskId <= 0) {
      throw new BadRequestException({
        message: 'Task ID must be a positive number.',
      });
    }

    return taskId;
  }

  private canAccessTask(taskUserId: number, user: AuthUser) {
    return user.role === 'admin' || taskUserId === user.id;
  }

  async findAll(user: AuthUser) {
    try {
      const tasks = await this.prisma.task.findMany({
        where: user.role === 'admin' ? undefined : { userId: user.id },
        orderBy: {
          createdAt: 'desc',
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
      });

      return {
        data: tasks,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new InternalServerErrorException({
        message: 'Failed to fetch tasks.',
      });
    }
  }

  async findOne(id: string, user: AuthUser) {
    try {
      const taskId = this.parseTaskId(id);

      const task = await this.prisma.task.findUnique({
        where: {
          id: taskId,
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
      });

      if (!task) {
        throw new NotFoundException({
          message: 'Task not found.',
        });
      }

      if (!this.canAccessTask(task.userId, user)) {
        throw new ForbiddenException({
          message: 'You do not have permission to access this task.',
        });
      }

      return {
        data: task,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new InternalServerErrorException({
        message: 'Failed to fetch task.',
      });
    }
  }

  async create(body: unknown, user: AuthUser) {
    try {
      const validation = createTaskSchema.safeParse(body);

      if (!validation.success) {
        throw new BadRequestException({
          message: 'Invalid task data.',
          errors: validation.error.flatten().fieldErrors,
        });
      }

      const { title, description, priority, dueDate } = validation.data;

      const task = await this.prisma.task.create({
        data: {
          title,
          description,
          priority,
          dueDate: new Date(dueDate),
          userId: user.id,
        },
      });

      return {
        message: 'Task created successfully.',
        data: task,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new InternalServerErrorException({
        message: 'Failed to create task.',
      });
    }
  }

  async update(id: string, body: unknown, user: AuthUser) {
    try {
      const taskId = this.parseTaskId(id);

      const validation = updateTaskSchema.safeParse(body);

      if (!validation.success) {
        throw new BadRequestException({
          message: 'Invalid task data.',
          errors: validation.error.flatten().fieldErrors,
        });
      }

      const existingTask = await this.prisma.task.findUnique({
        where: {
          id: taskId,
        },
      });

      if (!existingTask) {
        throw new NotFoundException({
          message: 'Task not found.',
        });
      }

      if (!this.canAccessTask(existingTask.userId, user)) {
        throw new ForbiddenException({
          message: 'You do not have permission to update this task.',
        });
      }

      const { dueDate, ...rest } = validation.data;

      const updateData = {
        ...rest,
        ...(dueDate ? { dueDate: new Date(dueDate) } : {}),
      };

      const updatedTask = await this.prisma.task.update({
        where: {
          id: taskId,
        },
        data: updateData,
      });

      return {
        message: 'Task updated successfully.',
        data: updatedTask,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new InternalServerErrorException({
        message: 'Failed to update task.',
      });
    }
  }

  async remove(id: string) {
    try {
      const taskId = this.parseTaskId(id);

      const existingTask = await this.prisma.task.findUnique({
        where: {
          id: taskId,
        },
      });

      if (!existingTask) {
        throw new NotFoundException({
          message: 'Task not found.',
        });
      }

      await this.prisma.task.delete({
        where: {
          id: taskId,
        },
      });

      return {
        message: 'Task deleted successfully.',
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new InternalServerErrorException({
        message: 'Failed to delete task.',
      });
    }
  }
}
