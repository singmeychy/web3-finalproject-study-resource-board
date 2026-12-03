import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { api } from '../api.js';
import { MascotIcon } from '../components/Icons.jsx';

export default function Register() {
  const { setUser, showFlash } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const data = await api.register({ username, email, password });
      setUser(data.user);
      showFlash('success', `Account created! Welcome, ${data.user.username}!`);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="study-auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-mascot-wrapper">
            <MascotIcon size={64} />
          </div>
          <h1>Create Student Account</h1>
          <p className="auth-sub">Join your classmates and start sharing study materials today.</p>
        </div>

        {error && (
          <div className="study-alert alert-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="auth-form" noValidate>
          <div className="form-field-group">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <input
              id="username"
              type="text"
              className="form-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. alex_smith"
              autoComplete="username"
              required
            />
            <span className="field-hint">3–30 characters (letters, numbers, underscores)</span>
          </div>

          <div className="form-field-group">
            <label htmlFor="email" className="form-label">
              Student Email
            </label>
            <input
              id="email"
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@university.edu"
              autoComplete="email"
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
              placeholder="At least 8 characters"
              autoComplete="new-password"
              required
            />
            <span className="field-hint">At least 8 characters</span>
          </div>

          <button
            type="submit"
            className="btn-primary-pill auth-submit-btn"
            disabled={busy}
          >
            {busy ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer-link">
          <span>Already registered?</span>{' '}
          <Link to="/login" className="auth-link">
            Log in to your account
          </Link>
        </div>
      </div>
    </div>
  );
}
