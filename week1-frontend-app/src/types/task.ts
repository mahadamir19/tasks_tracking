export type TaskPriority = 'low' | 'medium' | 'high';

export type Task = {
  id: number;
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
  completed: boolean;
};

export type NewTask = {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
};
