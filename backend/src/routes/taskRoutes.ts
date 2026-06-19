import { Router } from 'express';
import prisma from '../lib/prisma';
import {
  createTaskSchema,
  updateTaskSchema,
} from '../validators/taskValidator';

const router = Router();

const parseTaskId = (id: string) => {
  const taskId = Number(id);

  if (!Number.isInteger(taskId) || taskId <= 0) {
    return null;
  }

  return taskId;
};

router.get('/', async (req, res) => {
  try {
    const userIdQuery = req.query.userId;
    let userId: number | undefined;

    if (userIdQuery) {
      userId = Number(userIdQuery);

      if (!Number.isInteger(userId) || userId <= 0) {
        return res.status(400).json({
          message: 'userId must be a positive number.',
        });
      }
    }

    const tasks = await prisma.task.findMany({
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

    return res.status(200).json({
      data: tasks,
    });
  } catch {
    return res.status(500).json({
      message: 'Failed to fetch tasks.',
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const taskId = parseTaskId(req.params.id);

    if (!taskId) {
      return res.status(400).json({
        message: 'Task ID must be a positive number.',
      });
    }

    const task = await prisma.task.findUnique({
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
      return res.status(404).json({
        message: 'Task not found.',
      });
    }

    return res.status(200).json({
      data: task,
    });
  } catch {
    return res.status(500).json({
      message: 'Failed to fetch task.',
    });
  }
});

router.post('/', async (req, res) => {
  try {
    const validation = createTaskSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        message: 'Invalid task data.',
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const { title, description, priority, dueDate, userId } = validation.data;

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      return res.status(404).json({
        message: 'User not found.',
      });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description,
        priority,
        dueDate: new Date(dueDate),
        userId,
      },
    });

    return res.status(201).json({
      message: 'Task created successfully.',
      data: task,
    });
  } catch {
    return res.status(500).json({
      message: 'Failed to create task.',
    });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const taskId = parseTaskId(req.params.id);

    if (!taskId) {
      return res.status(400).json({
        message: 'Task ID must be a positive number.',
      });
    }

    const validation = updateTaskSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        message: 'Invalid task data.',
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const existingTask = await prisma.task.findUnique({
      where: {
        id: taskId,
      },
    });

    if (!existingTask) {
      return res.status(404).json({
        message: 'Task not found.',
      });
    }

    const updateData = {
      ...validation.data,
      dueDate: validation.data.dueDate
        ? new Date(validation.data.dueDate)
        : undefined,
    };

    const updatedTask = await prisma.task.update({
      where: {
        id: taskId,
      },
      data: updateData,
    });

    return res.status(200).json({
      message: 'Task updated successfully.',
      data: updatedTask,
    });
  } catch {
    return res.status(500).json({
      message: 'Failed to update task.',
    });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const taskId = parseTaskId(req.params.id);

    if (!taskId) {
      return res.status(400).json({
        message: 'Task ID must be a positive number.',
      });
    }

    const existingTask = await prisma.task.findUnique({
      where: {
        id: taskId,
      },
    });

    if (!existingTask) {
      return res.status(404).json({
        message: 'Task not found.',
      });
    }

    await prisma.task.delete({
      where: {
        id: taskId,
      },
    });

    return res.status(200).json({
      message: 'Task deleted successfully.',
    });
  } catch {
    return res.status(500).json({
      message: 'Failed to delete task.',
    });
  }
});

export default router;
