import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import type { Task } from '../types/task';

type AddTaskProps = {
  onAddTask: (task: Task) => void;
};

export default function AddTask({ onAddTask }: AddTaskProps) {
  const navigate = useNavigate();

  const handleAddTask = (task: Task) => {
    onAddTask(task);
    navigate('/tasks');
  };

  return (
    <section>
      <h1>Add New Task</h1>
      <p>Fill out the form below to add a new task.</p>

      <TaskForm onAddTask={handleAddTask} />
    </section>
  );
}