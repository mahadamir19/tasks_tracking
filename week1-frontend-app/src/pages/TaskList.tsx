import TaskCard from '../components/TaskCard';
import type { Task } from '../types/task';

type TaskListProps = {
  tasks: Task[];
  isLoading: boolean;
  error: string;
  successMessage: string;
  onToggleComplete: (taskId: number) => void;
  onDeleteTask: (taskId: number) => void;
};

export default function TaskList({
  tasks,
  isLoading,
  error,
  successMessage,
  onToggleComplete,
  onDeleteTask,
}: TaskListProps) {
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
              onToggleComplete={onToggleComplete}
              onDeleteTask={onDeleteTask}
            />
          ))}
        </div>
      )}
    </section>
  );
}
