import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function About() {
  const { isAuthenticated, user, accessToken } = useAuth();

  return (
    <section>
      <h1>About</h1>

      <p>
        This is a simple Task Manager frontend built for Week 1 frontend
        fundamentals and extended in Week 3 with authentication and backend
        integration.
      </p>

      <p>
        The app lets users register, log in, view their own tasks, create new
        tasks, update task completion status, and interact with a protected
        backend API.
      </p>

      <h2>Current User</h2>

      {isAuthenticated && user ? (
        <div className="user-info-card">
          <p>
            <strong>Name:</strong> {user.name}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Role:</strong> {user.role}
          </p>

          <p>
            <strong>User ID:</strong> {user.id}
          </p>

          <p>
            <strong>JWT Stored:</strong> {accessToken ? 'Yes' : 'No'}
          </p>
        </div>
      ) : (
        <p>
          No user is currently logged in. <Link to="/login">Login</Link> to see
          your account information here.
        </p>
      )}
    </section>
  );
}
