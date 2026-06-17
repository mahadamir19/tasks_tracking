import type { NewTask, Task } from '../types/task';

let mockTasks: Task[] = [
  {
    id: 1,
    title: 'Complete Week 1 routing',
    description: 'Set up Home, Tasks, Add Task, and About routes.',
    priority: 'high',
    dueDate: '2026-06-20',
    completed: true,
  },
  {
    id: 2,
    title: 'Build task form',
    description: 'Create a form with client-side validation.',
    priority: 'medium',
    dueDate: '2026-06-22',
    completed: false,
  },
];

const delay = (ms: number) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export async function getTasks(): Promise<Task[]> {
  await delay(500);
  return [...mockTasks];
}

export async function createTask(taskInput: NewTask): Promise<Task> {
  await delay(500);

  const newTask: Task = {
    id: Date.now(),
    ...taskInput,
    completed: false,
  };

  mockTasks = [newTask, ...mockTasks];

  return newTask;
}

export async function updateTask(
  taskId: number,
  updates: Partial<Task>
): Promise<Task> {
  await delay(400);

  const taskExists = mockTasks.some((task) => task.id === taskId);

  if (!taskExists) {
    throw new Error('Task not found.');
  }

  mockTasks = mockTasks.map((task) =>
    task.id === taskId ? { ...task, ...updates } : task
  );

  const updatedTask = mockTasks.find((task) => task.id === taskId);

  if (!updatedTask) {
    throw new Error('Could not update task.');
  }

  return updatedTask;
}

export async function deleteTask(taskId: number): Promise<void> {
  await delay(400);

  const taskExists = mockTasks.some((task) => task.id === taskId);

  if (!taskExists) {
    throw new Error('Task not found.');
  }

  mockTasks = mockTasks.filter((task) => task.id !== taskId);
}
