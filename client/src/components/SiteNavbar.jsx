import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { MascotIcon, ArrowRightIcon } from './Icons.jsx';

export default function SiteNavbar() {
  const { user } = useAuth();

  return (
    <header className="landing-navbar">
      <div className="landing-nav-container">
        <Link to="/" className="landing-brand">
          <MascotIcon size={24} />
          <span className="brand-text">
            Jomnes<strong>Hub</strong>
          </span>
        </Link>

        <nav className="landing-links">
          <a href="/#features">Features</a>
          <a href="/#subjects">Subjects</a>
          <NavLink
            to="/library"
            className={({ isActive }) => (isActive ? 'landing-link-active' : '')}
          >
            Resource
          </NavLink>
        </nav>

        <div className="landing-nav-actions">
          {user ? (
            <div className="landing-user-badge">
              <span>Signed in as <strong>{user.username}</strong></span>
              <Link to="/dashboard" className="btn-landing-cta">
                <span>Dashboard</span>
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-landing-secondary">Log in</Link>
              <Link to="/register" className="btn-landing-cta">
                <span>Register</span>
                <ArrowRightIcon size={16} />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}