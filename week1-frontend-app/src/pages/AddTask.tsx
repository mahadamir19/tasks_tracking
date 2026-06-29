import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTask } from '../api/tasks';
import TaskForm from '../components/TaskForm';
import { useAuth } from '../hooks/useAuth';
import type { NewTask } from '../types/task';

export default function AddTask() {
  const { accessToken } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleAddTask = async (task: NewTask) => {
    if (!accessToken) {
      setError('You must be logged in to add a task.');
      return;
    }

    try {
      setError('');
      await createTask(task, accessToken);
      navigate('/tasks');
    } catch {
      setError('Failed to add task. Please try again.');
    }
  };

  return (
    <section>
      <h1>Add New Task</h1>
      <p>Fill out the form below to add a new task.</p>

      {error && <p className="error-message">{error}</p>}

      <TaskForm onAddTask={handleAddTask} />
    </section>
  );
}
