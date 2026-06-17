import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section>
      <h1>Task Manager</h1>
      <p>
        Welcome to your task manager app. You can view your current tasks and
        add new tasks to stay organized.
      </p>

      <div className="home-actions">
        <Link to="/tasks">View Tasks</Link>
        <Link to="/tasks/new">Add New Task</Link>
      </div>
    </section>
  );
}
