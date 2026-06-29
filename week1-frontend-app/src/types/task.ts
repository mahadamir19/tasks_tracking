import type { AuthUser } from './auth';

export type TaskPriority = 'low' | 'medium' | 'high';

export type Task = {
  id: number;
  title: string;
  description: string | null;
  priority: TaskPriority;
  dueDate: string;
  completed: boolean;
  userId: number;
  user?: AuthUser;
  createdAt?: string;
  updatedAt?: string;
};

export type NewTask = {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
};

export type UpdateTask = Partial<NewTask> & {
  completed?: boolean;
};
