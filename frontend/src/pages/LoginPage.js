import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = await loginUser(email, password);
    if (data.access_token) {
      login(data.access_token);
      navigate('/dashboard');
      return;
    }
    setError(data.message || 'Login failed');
  };

  return (
    <section className="auth-page">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Login</h2>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" />
        </label>
        <label>
          Password
          <input value={password} onChange={(e) => setPassword(e.target.value)} required type="password" />
        </label>
        {error && <div className="error-message">{error}</div>}
        <button type="submit">Login</button>
        <p>
          New here? <Link to="/register">Create account</Link>
        </p>
      </form>
    </section>
  );
}
