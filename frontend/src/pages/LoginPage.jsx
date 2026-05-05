import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/studios');
    } catch (requestError) {
      const backendMessage = requestError.response?.data?.message;
      setError(backendMessage || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-layout">
      <article className="auth-card">
        <h1>SONIC STUDIO RESERVE</h1>
        <p className="muted">Sign in to continue</p>

        {error && <p className="error">{error}</p>}

        <form className="form" onSubmit={submit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="client@example.com"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </label>

          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="muted credentials">Admin: admin@example.com / admin123</p>
        <p className="muted credentials">Client: client@example.com / client123</p>
      </article>
    </section>
  );
}

export default LoginPage;
