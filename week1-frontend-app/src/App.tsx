import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from './api/tasks';
import Layout from './components/Layout';
import About from './pages/About';
import AddTask from './pages/AddTask';
import Home from './pages/Home';
import TaskList from './pages/TaskList';
import type { NewTask, Task } from './types/task';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const loadTasks = async () => {
      try {
        setIsLoading(true);
        setError('');

        const loadedTasks = await getTasks();
        setTasks(loadedTasks);
      } catch {
        setError('Failed to load tasks. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  const handleAddTask = async (taskInput: NewTask) => {
    try {
      setError('');
      setSuccessMessage('');

      const newTask = await createTask(taskInput);
      setTasks((currentTasks) => [newTask, ...currentTasks]);
      setSuccessMessage('Task added successfully.');
    } catch {
      setError('Failed to add task. Please try again.');
    }
  };

  const handleToggleComplete = async (taskId: number) => {
    const taskToUpdate = tasks.find((task) => task.id === taskId);

    if (!taskToUpdate) {
      setError('Task not found.');
      return;
    }

    try {
      setError('');
      setSuccessMessage('');

      const updatedTask = await updateTask(taskId, {
        completed: !taskToUpdate.completed,
      });

      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === taskId ? updatedTask : task
        )
      );

      setSuccessMessage('Task updated successfully.');
    } catch {
      setError('Failed to update task. Please try again.');
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    try {
      setError('');
      setSuccessMessage('');

      await deleteTask(taskId);

      setTasks((currentTasks) =>
        currentTasks.filter((task) => task.id !== taskId)
      );

      setSuccessMessage('Task deleted successfully.');
    } catch {
      setError('Failed to delete task. Please try again.');
    }
  };

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        <Route
          path="tasks"
          element={
            <TaskList
              tasks={tasks}
              isLoading={isLoading}
              error={error}
              successMessage={successMessage}
              onToggleComplete={handleToggleComplete}
              onDeleteTask={handleDeleteTask}
            />
          }
        />

        <Route
          path="tasks/new"
          element={<AddTask onAddTask={handleAddTask} />}
        />

        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}

export default App;