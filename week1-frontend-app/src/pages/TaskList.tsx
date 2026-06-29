import { useEffect, useState } from 'react';
import { deleteTask, getTasks, updateTask } from '../api/tasks';
import TaskCard from '../components/TaskCard';
import { useAuth } from '../hooks/useAuth';
import type { Task } from '../types/task';

export default function TaskList() {
  const { accessToken, user } = useAuth();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const loadTasks = async () => {
      if (!accessToken) {
        setError('You must be logged in to view tasks.');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError('');

        const loadedTasks = await getTasks(accessToken);
        setTasks(loadedTasks);
      } catch {
        setError('Failed to load tasks. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, [accessToken]);

  const handleToggleComplete = async (taskId: number) => {
    if (!accessToken) {
      setError('You must be logged in to update tasks.');
      return;
    }

    const taskToUpdate = tasks.find((task) => task.id === taskId);

    if (!taskToUpdate) {
      setError('Task not found.');
      return;
    }

    try {
      setError('');
      setSuccessMessage('');

      const updatedTask = await updateTask(
        taskId,
        {
          completed: !taskToUpdate.completed,
        },
        accessToken
      );

      setTasks((currentTasks) =>
        currentTasks.map((task) => (task.id === taskId ? updatedTask : task))
      );

      setSuccessMessage('Task updated successfully.');
    } catch {
      setError('Failed to update task. Please try again.');
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    if (!accessToken) {
      setError('You must be logged in to delete tasks.');
      return;
    }

    try {
      setError('');
      setSuccessMessage('');

      const message = await deleteTask(taskId, accessToken);

      setTasks((currentTasks) =>
        currentTasks.filter((task) => task.id !== taskId)
      );

      setSuccessMessage(message);
    } catch {
      setError('Only admin users can delete tasks.');
    }
  };

  if (isLoading) {
    return (
      <section>
        <h1>Current Tasks</h1>
        <p>Loading tasks...</p>
      </section>
    );
  }

  return (
    <section>
      <h1>Current Tasks</h1>

      {user?.role !== 'admin' && (
        <p>
          You are logged in as a normal user. You can create and update your own
          tasks, but only admins can delete tasks.
        </p>
      )}

      {error && <p className="error-message">{error}</p>}
      {successMessage && <p className="success-message">{successMessage}</p>}

      {tasks.length === 0 ? (
        <p>No tasks yet. Add a new task to get started.</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onDeleteTask={handleDeleteTask}
            />
          ))}
        </div>
      )}
    </section>
  );
}
