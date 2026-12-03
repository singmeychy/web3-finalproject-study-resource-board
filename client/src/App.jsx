import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';
import Sidebar from './components/Sidebar.jsx';
import SiteNavbar from './components/SiteNavbar.jsx';
import RightCompanion from './components/RightCompanion.jsx';
import Landing from './pages/Landing.jsx';
import Library from './pages/Library.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Details from './pages/Details.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ResourceForm from './pages/ResourceForm.jsx';
import MyResources from './pages/MyResources.jsx';
import NotFound from './pages/NotFound.jsx';

function RequireLogin({ children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner" />
        <p>Checking authentication…</p>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace state={{ needLogin: true }} />;
  return children;
}

export default function App() {
  const { flash, clearFlash } = useAuth();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [companionOpen, setCompanionOpen] = useState(true);

  // Clear flash notification on navigation after timeout
  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(clearFlash, 6000);
    return () => clearTimeout(t);
  }, [flash, clearFlash]);

  const flashBox = flash && (
    <div
      className={`study-flash-alert alert-${flash.type}`}
      role={flash.type === 'error' ? 'alert' : 'status'}
    >
      <span className="flash-message-text">{flash.text}</span>
      <button type="button" className="flash-close-btn" aria-label="Dismiss notification" onClick={clearFlash}>
        ✕
      </button>
    </div>
  );

  const path = location.pathname;
  const isDashboardArea =
    path === '/dashboard' || path === '/my' || path === '/resources/new' || /^\/resources\/[^/]+\/edit$/.test(path);
  const isAuthPage = path === '/login' || path === '/register';

  // Landing page: its own layout
  if (path === '/') {
    return (
      <>
        {flash && <div className="flash-floating">{flashBox}</div>}
        <Landing />
      </>
    );
  }

  // Login / Register: standalone pages (no navbar, no sidebar)
  if (isAuthPage) {
    return (
      <div className="auth-standalone">
        <main className="auth-standalone-main">
          {flashBox}
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </div>
    );
  }

  // Dashboard area: sidebar + content + assistant, no top navbar
  if (isDashboardArea) {
    return (
      <div className="study-app-layout">
        <Sidebar mobileOpen={sidebarOpen} setMobileOpen={setSidebarOpen} />

        <div className="study-main-wrapper">
          <button
            type="button"
            className="mobile-menu-btn floating-menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>

          <main className="study-main-content" key={path}>
            {flashBox}
            <Routes>
              <Route path="/dashboard" element={<RequireLogin><Dashboard /></RequireLogin>} />
              <Route path="/my" element={<RequireLogin><MyResources /></RequireLogin>} />
              <Route path="/resources/new" element={<RequireLogin><ResourceForm /></RequireLogin>} />
              <Route path="/resources/:id/edit" element={<RequireLogin><ResourceForm /></RequireLogin>} />
            </Routes>
          </main>
        </div>

        {/* {!companionOpen && (
          <button
            type="button"
            className="assistant-fab"
            onClick={() => setCompanionOpen(true)}
            title="Show Assistant"
          >
            Assistant
          </button>
        )}
        <RightCompanion open={companionOpen} onToggle={() => setCompanionOpen(!companionOpen)} /> */}
      </div>
    );
  }

  // Public pages: Library, resource details, 404 (own page with top navbar)
  return (
    <div className="public-layout">
      <SiteNavbar />
      <main className="public-main">
        {flashBox}
        <Routes>
          <Route path="/library" element={<Library />} />
          <Route path="/browse" element={<Navigate to="/library" replace />} />
          <Route path="/resources/:id" element={<Details />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
