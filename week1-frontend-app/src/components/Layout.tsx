import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Layout() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div>
      <header className="site-header">
        <nav className="navbar">
          <NavLink to="/">Home</NavLink>

          {isAuthenticated && (
            <>
              <NavLink to="/tasks">Tasks</NavLink>
              <NavLink to="/tasks/new">Add Task</NavLink>
            </>
          )}

          <NavLink to="/about">About</NavLink>

          {!isAuthenticated ? (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          ) : (
            <>
              <span>
                {user?.email} ({user?.role})
              </span>
              <button type="button" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </nav>
      </header>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
