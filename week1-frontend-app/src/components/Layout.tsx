import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div>
      <header>
        <nav>
          <Link to="/">Home</Link> |{' '}
          <Link to="/tasks">Tasks</Link> |{' '}
          <Link to="/tasks/new">Add Task</Link> |{' '}
          <Link to="/about">About</Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}