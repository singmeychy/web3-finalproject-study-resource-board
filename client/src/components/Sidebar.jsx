import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { api } from '../api.js';
import { MascotIcon, FolderIcon, BookIcon, PlusIcon, SearchIcon } from './Icons.jsx';

export default function Sidebar({ mobileOpen, setMobileOpen }) {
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

  const getInitials = (name) => {
    if (!name) return '??';
    return name.slice(0, 2).toUpperCase();
  };

  const closeMobile = () => {
    if (setMobileOpen) setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div className="sidebar-backdrop" onClick={closeMobile} />
      )}

      <aside className={`study-sidebar ${mobileOpen ? 'open' : ''}`}>
        {/* Sub-panel Drawer */}
        <div className="sidebar-drawer">
          {/* Brand */}
          <div className="drawer-header">
            <Link to="/" className="drawer-brand" onClick={closeMobile}>
              <MascotIcon size={34} />
              <span className="brand-text">Jomnes<strong>Hub</strong></span>
            </Link>
          </div>

          {/* Dashboard navigation */}
          <nav className="drawer-nav">
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `drawer-item ${isActive ? 'active' : ''}`}
              onClick={closeMobile}
            >
              <span className="item-icon"><BookIcon size={16} /></span>
              <span className="item-label">Dashboard</span>
            </NavLink>
            <NavLink
              to="/my"
              className={({ isActive }) => `drawer-item ${isActive ? 'active' : ''}`}
              onClick={closeMobile}
            >
              <span className="item-icon"><FolderIcon size={16} /></span>
              <span className="item-label">My Resources</span>
            </NavLink>
            <NavLink
              to="/resources/new"
              className={({ isActive }) => `drawer-item ${isActive ? 'active' : ''}`}
              onClick={closeMobile}
            >
              <span className="item-icon"><PlusIcon size={16} /></span>
              <span className="item-label">Share Resource</span>
            </NavLink>
            <Link to="/library" className="drawer-item" onClick={closeMobile}>
              <span className="item-icon"><SearchIcon size={16} /></span>
              <span className="item-label">Browse Library</span>
            </Link>
          </nav>

          {/* User Account / Footer */}
          <div className="drawer-footer">
            {user ? (
              <div className="user-profile-box">
                <div className="user-profile-info">
                  <div className="profile-avatar">{getInitials(user.username)}</div>
                  <div className="profile-text">
                    <span className="profile-name">{user.username}</span>
                    <span className="profile-status">Student</span>
                  </div>
                </div>
                <button type="button" className="btn-logout" onClick={handleLogout} title="Log out">
                  Log out
                </button>
              </div>
            ) : (
              <div className="auth-box">
                <Link to="/login" className="btn-auth-signin" onClick={closeMobile}>Log in</Link>
                <Link to="/register" className="btn-auth-signup" onClick={closeMobile}>Register</Link>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
