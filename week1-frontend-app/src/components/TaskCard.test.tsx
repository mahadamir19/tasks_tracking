import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import TaskCard from './TaskCard';
import type { Task } from '../types/task';

describe('TaskCard', () => {
  const task: Task = {
    id: 1,
    title: 'Finish frontend tests',
    description: 'Write unit tests for the task manager app.',
    priority: 'high',
    dueDate: '2099-12-31',
    completed: false,
  };

  it('renders task details correctly', () => {
    render(
      <TaskCard
        task={task}
        onToggleComplete={vi.fn()}
        onDeleteTask={vi.fn()}
      />
    );

    expect(screen.getByText('Finish frontend tests')).toBeInTheDocument();
    expect(
      screen.getByText('Write unit tests for the task manager app.')
    ).toBeInTheDocument();
    expect(screen.getByText(/high/i)).toBeInTheDocument();
    expect(screen.getByText(/2099-12-31/i)).toBeInTheDocument();
    expect(screen.getByText(/not completed/i)).toBeInTheDocument();
  });

  it('calls toggle and delete handlers when buttons are clicked', async () => {
    const user = userEvent.setup();
    const onToggleComplete = vi.fn();
    const onDeleteTask = vi.fn();

    render(
      <TaskCard
        task={task}
        onToggleComplete={onToggleComplete}
        onDeleteTask={onDeleteTask}
      />
    );

    await user.click(screen.getByRole('button', { name: /mark complete/i }));
    await user.click(screen.getByRole('button', { name: /delete/i }));

    expect(onToggleComplete).toHaveBeenCalledWith(1);
    expect(onDeleteTask).toHaveBeenCalledWith(1);
  });
});