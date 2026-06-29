import { apiRequest } from './http';
import type { NewTask, Task, UpdateTask } from '../types/task';

type TaskListResponse = {
  data: Task[];
};

type TaskResponse = {
  message?: string;
  data: Task;
};

type DeleteTaskResponse = {
  message: string;
};

export async function getTasks(token: string): Promise<Task[]> {
  const response = await apiRequest<TaskListResponse>('/api/tasks', {
    token,
  });

  return response.data;
}

export async function createTask(
  taskInput: NewTask,
  token: string
): Promise<Task> {
  const response = await apiRequest<TaskResponse>('/api/tasks', {
    method: 'POST',
    body: taskInput,
    token,
  });

  return response.data;
}

export async function updateTask(
  taskId: number,
  updates: UpdateTask,
  token: string
): Promise<Task> {
  const response = await apiRequest<TaskResponse>(`/api/tasks/${taskId}`, {
    method: 'PUT',
    body: updates,
    token,
  });

  return response.data;
}

export async function deleteTask(
  taskId: number,
  token: string
): Promise<string> {
  const response = await apiRequest<DeleteTaskResponse>(
    `/api/tasks/${taskId}`,
    {
      method: 'DELETE',
      token,
    }
  );

  return response.message;
}
