import TaskCard from '../components/TaskCard';
import type { Task } from '../types/task';

type TaskListProps = {
  tasks: Task[];
  onToggleComplete: (taskId: number) => void;
  onDeleteTask: (taskId: number) => void;
};

export default function TaskList({
  tasks,
  onToggleComplete,
  onDeleteTask,
}: TaskListProps) {
  return (
    <section>
      <h1>Current Tasks</h1>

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