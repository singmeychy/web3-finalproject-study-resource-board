import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { api } from '../api.js';
import { MascotIcon } from './Icons.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/library', label: 'Library' },
  { to: '/dashboard', label: 'Dashboard' },
];

/** Top navbar for the public pages (Library, resource details). */
export default function HeaderBar() {
  const { user, setUser, showFlash } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await api.logout();
      setUser(null);
      showFlash('success', 'You have been logged out.');
      navigate('/library');
    } catch (err) {
      showFlash('error', err.message);
    }
  }

  return (
    <header className="study-topbar public-topbar">
      <div className="topbar-left">
        <Link to="/" className="topbar-brand">
          <MascotIcon size={30} />
          <span>Jomnes<strong>Hub</strong></span>
        </Link>
        <nav className="topbar-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `topbar-nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="topbar-right">
        {user ? (
          <>
            <span className="topbar-user-pill" title={`Signed in as ${user.username}`}>
              <span className="user-dot" />
              <span>{user.username}</span>
            </span>
            <button type="button" className="topbar-auth-pill" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login" className="topbar-auth-pill">Log in</Link>
            <Link to="/register" className="topbar-share-pill"><span>Register</span></Link>
          </>
        )}
      </div>
    </header>
  );
}
