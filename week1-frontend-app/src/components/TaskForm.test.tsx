import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import TaskForm from './TaskForm';

describe('TaskForm', () => {
  it('shows validation errors when required fields are missing', async () => {
    const user = userEvent.setup();
    const onAddTask = vi.fn();

    render(<TaskForm onAddTask={onAddTask} />);

    await user.click(screen.getByRole('button', { name: /add task/i }));

    expect(screen.getByText(/title is required/i)).toBeInTheDocument();
    expect(screen.getByText(/due date is required/i)).toBeInTheDocument();
    expect(onAddTask).not.toHaveBeenCalled();
  });

  it('submits a valid task', async () => {
    const user = userEvent.setup();
    const onAddTask = vi.fn();

    render(<TaskForm onAddTask={onAddTask} />);

    await user.type(screen.getByLabelText(/title/i), 'Complete test setup');
    await user.type(
      screen.getByLabelText(/description/i),
      'Add Vitest and React Testing Library tests.'
    );
    await user.selectOptions(screen.getByLabelText(/priority/i), 'high');
    await user.type(screen.getByLabelText(/due date/i), '2099-12-31');

    await user.click(screen.getByRole('button', { name: /add task/i }));

    expect(onAddTask).toHaveBeenCalledWith({
      title: 'Complete test setup',
      description: 'Add Vitest and React Testing Library tests.',
      priority: 'high',
      dueDate: '2099-12-31',
    });
  });

  it('rejects a due date in the past', async () => {
    const user = userEvent.setup();
    const onAddTask = vi.fn();

    render(<TaskForm onAddTask={onAddTask} />);

    await user.type(screen.getByLabelText(/title/i), 'Old task');
    await user.type(screen.getByLabelText(/due date/i), '2000-01-01');

    await user.click(screen.getByRole('button', { name: /add task/i }));

    expect(
      screen.getByText(/due date cannot be in the past/i)
    ).toBeInTheDocument();
    expect(onAddTask).not.toHaveBeenCalled();
  });
});
