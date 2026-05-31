import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { token, logout, user } = useAuth();

  return (
    <header className="navbar">
      <div className="brand">StudyMate</div>
      <nav>
        <Link to="/">Home</Link>
        {token ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button className="link-button" onClick={logout}>Logout</button>
            <span className="user-badge">{user?.name || 'Student'}</span>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
