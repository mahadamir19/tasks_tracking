import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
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
      return null;
    }

    return taskId;
  }

  async findAll(userIdQuery?: string) {
    try {
      let userId: number | undefined;

      if (userIdQuery) {
        userId = Number(userIdQuery);

        if (!Number.isInteger(userId) || userId <= 0) {
          throw new BadRequestException({
            message: 'userId must be a positive number.',
          });
        }
      }

      const tasks = await this.prisma.task.findMany({
        where: userId ? { userId } : undefined,
        orderBy: {
          createdAt: 'desc',
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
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

  async findOne(id: string) {
    try {
      const taskId = this.parseTaskId(id);

      if (!taskId) {
        throw new BadRequestException({
          message: 'Task ID must be a positive number.',
        });
      }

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
            },
          },
        },
      });

      if (!task) {
        throw new NotFoundException({
          message: 'Task not found.',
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

  async create(body: unknown) {
    try {
      const validation = createTaskSchema.safeParse(body);

      if (!validation.success) {
        throw new BadRequestException({
          message: 'Invalid task data.',
          errors: validation.error.flatten().fieldErrors,
        });
      }

      const { title, description, priority, dueDate, userId } = validation.data;

      const user = await this.prisma.user.findUnique({
        where: {
          id: userId,
        },
      });

      if (!user) {
        throw new NotFoundException({
          message: 'User not found.',
        });
      }

      const task = await this.prisma.task.create({
        data: {
          title,
          description,
          priority,
          dueDate: new Date(dueDate),
          userId,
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

  async update(id: string, body: unknown) {
    try {
      const taskId = this.parseTaskId(id);

      if (!taskId) {
        throw new BadRequestException({
          message: 'Task ID must be a positive number.',
        });
      }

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

      if (!taskId) {
        throw new BadRequestException({
          message: 'Task ID must be a positive number.',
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
