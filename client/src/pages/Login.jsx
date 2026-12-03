import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { api } from '../api.js';
import { MascotIcon } from '../components/Icons.jsx';

export default function Login() {
  const { setUser, showFlash } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const needLogin = location.state && location.state.needLogin;

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const data = await api.login({ identifier, password });
      setUser(data.user);
      showFlash('success', `Welcome back, ${data.user.username}!`);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function fillDemo() {
    setIdentifier('demo');
    setPassword('Demo1234');
    setError('');
  }

  return (
    <div className="study-auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-mascot-wrapper">
            <MascotIcon size={64} />
          </div>
          <h1>Welcome to JomnesHub</h1>
          <p className="auth-sub">Access your personal study sets, notes, and shared guides.</p>
        </div>

        {needLogin && (
          <div className="study-alert alert-info">
            Please log in or register to share and manage study resources.
          </div>
        )}

        {error && (
          <div className="study-alert alert-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="auth-form" noValidate>
          <div className="form-field-group">
            <label htmlFor="identifier" className="form-label">
              Username or Email
            </label>
            <input
              id="identifier"
              type="text"
              className="form-input"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g. alice or alice@example.com"
              autoComplete="username"
              required
            />
          </div>

          <div className="form-field-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn-primary-pill auth-submit-btn"
            disabled={busy}
          >
            {busy ? 'Signing in...' : 'Sign in to JomnesHub'}
          </button>
        </form>

        <div className="demo-credentials-box">
          <div className="demo-text">
            <span>Testing with Demo Account?</span>
            <small>Username: <code>demo</code> / Password: <code>Demo1234</code></small>
          </div>
          <button type="button" className="btn-demo-fill" onClick={fillDemo}>
            Quick Fill Demo
          </button>
        </div>

        <div className="auth-footer-link">
          <span>Don&apos;t have an account yet?</span>{' '}
          <Link to="/register" className="auth-link">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}
