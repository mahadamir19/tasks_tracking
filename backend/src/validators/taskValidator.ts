import { z } from 'zod';

const prioritySchema = z.enum(['low', 'medium', 'high']);

const dueDateSchema = z
  .string()
  .min(1, 'Due date is required.')
  .refine((value) => !Number.isNaN(Date.parse(value)), {
    message: 'Due date must be a valid date.',
  });

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title must be at least 3 characters long.'),
  description: z.string().trim().optional(),
  priority: prioritySchema.default('medium'),
  dueDate: dueDateSchema,
  userId: z.number().int().positive('User ID must be a positive number.'),
});

export const updateTaskSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, 'Title must be at least 3 characters long.')
      .optional(),
    description: z.string().trim().optional(),
    priority: prioritySchema.optional(),
    dueDate: dueDateSchema.optional(),
    completed: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field is required for update.',
  });