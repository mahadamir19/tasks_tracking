import { useState, type FormEvent } from 'react';
import type { NewTask, TaskPriority } from '../types/task';

type TaskFormProps = {
  onAddTask: (task: NewTask) => Promise<void> | void;
};

type FormErrors = {
  title?: string;
  priority?: string;
  dueDate?: string;
};

export default function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required.';
    } else if (title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters.';
    }

    if (!priority) {
      newErrors.priority = 'Priority is required.';
    }

    if (!dueDate) {
      newErrors.dueDate = 'Due date is required.';
    } else {
      const selectedDate = new Date(dueDate);
      const today = new Date();

      today.setHours(0, 0, 0, 0);
      selectedDate.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        newErrors.dueDate = 'Due date cannot be in the past.';
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const newTask: NewTask = {
      title: title.trim(),
      description: description.trim() || 'No description provided.',
      priority,
      dueDate,
    };

    try {
      setIsSubmitting(true);
      await onAddTask(newTask);

      setTitle('');
      setDescription('');
      setPriority('medium');
      setDueDate('');
      setErrors({});
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          placeholder="Enter task title"
          onChange={(event) => setTitle(event.target.value)}
        />
        {errors.title && <p className="error-message">{errors.title}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          placeholder="Enter task description"
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          value={priority}
          onChange={(event) => setPriority(event.target.value as TaskPriority)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        {errors.priority && <p className="error-message">{errors.priority}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="dueDate">Due Date</label>
        <input
          id="dueDate"
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
        />
        {errors.dueDate && <p className="error-message">{errors.dueDate}</p>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Adding Task...' : 'Add Task'}
      </button>
    </form>
  );
}
