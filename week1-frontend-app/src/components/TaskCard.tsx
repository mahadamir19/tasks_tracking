import type { Task } from '../types/task';

type TaskCardProps = {
  task: Task;
  onToggleComplete: (taskId: number) => void;
  onDeleteTask: (taskId: number) => void;
};

export default function TaskCard({
  task,
  onToggleComplete,
  onDeleteTask,
}: TaskCardProps) {
  return (
    <div className="task-card">
      <div>
        <h3>{task.title}</h3>
        <p>{task.description}</p>

        <p>
          <strong>Priority:</strong> {task.priority}
        </p>

        <p>
          <strong>Due Date:</strong> {task.dueDate}
        </p>

        <p>
          <strong>Status:</strong>{' '}
          {task.completed ? 'Completed' : 'Not completed'}
        </p>
      </div>

      <div className="task-actions">
        <button type="button" onClick={() => onToggleComplete(task.id)}>
          {task.completed ? 'Mark Incomplete' : 'Mark Complete'}
        </button>

        <button type="button" onClick={() => onDeleteTask(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
