import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';
import ResourceCard from '../components/ResourceCard.jsx';
import {
  FolderIcon,
  BookIcon,
  CheckCircleIcon,
  EditIcon
} from '../components/Icons.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const [mine, setMine] = useState(null);
  const [library, setLibrary] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.mine().then(setMine).catch((e) => setError(e.message));
    api.list('', '').then(setLibrary).catch((e) => setError(e.message));
  }, []);

  const loading = mine === null || library === null;
  const published = mine ? mine.filter((r) => r.status === 'published') : [];
  const drafts = mine ? mine.filter((r) => r.status === 'draft') : [];
  const recentMine = mine ? mine.slice(0, 3) : [];
  const newFromOthers = library
    ? library.filter((r) => r.owner !== user.username).slice(0, 3)
    : [];

  const stats = [
    { label: 'Your resources', value: mine ? mine.length : '–', icon: <FolderIcon size={18} /> },
    { label: 'Published', value: mine ? published.length : '–', icon: <CheckCircleIcon size={18} /> },
    { label: 'Drafts', value: mine ? drafts.length : '–', icon: <EditIcon size={18} /> },
    { label: 'In the library', value: library ? library.length : '–', icon: <BookIcon size={18} /> },
  ];

  return (
    <div className="dash-page">
      <section className="dash-welcome">
        <div>
          <p className="dash-eyebrow">Dashboard</p>
          <h1>Welcome back, {user.username}</h1>
          <p className="dash-sub">Here&rsquo;s what&rsquo;s happening with the resources you&rsquo;ve shared.</p>
        </div>
      </section>

      {error && <div className="study-alert alert-error" role="alert">{error}</div>}

      <section className="dash-stats" aria-label="Your numbers">
        {stats.map((s) => (
          <div className="dash-stat" key={s.label}>
            <span className="dash-stat-icon">{s.icon}</span>
            <div>
              <div className="dash-stat-value">{s.value}</div>
              <div className="dash-stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </section>

      {loading && !error && (
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Loading your dashboard…</p>
        </div>
      )}

      {!loading && drafts.length > 0 && (
        <section className="dash-section">
          <div className="dash-section-head">
            <h2>Finish your drafts</h2>
            <span className="dash-section-note">Only you can see these until you publish.</span>
          </div>
          <ul className="dash-draft-list">
            {drafts.slice(0, 4).map((r) => (
              <li key={r.id} className="dash-draft-row">
                <div className="dash-draft-text">
                  <span className="dash-draft-title">{r.title}</span>
                  <span className="dash-draft-meta">{r.category}</span>
                </div>
                <Link to={`/resources/${r.id}/edit`} className="btn-action-edit">
                  <EditIcon size={14} />
                  <span>Continue editing</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!loading && (
        <section className="dash-section">
          <div className="dash-section-head">
            <h2>Your recent resources</h2>
            {mine.length > 0 && (
              <Link to="/my" className="dash-section-link">View all in My Resources →</Link>
            )}
          </div>
          {recentMine.length === 0 ? (
            <div className="study-empty-card">
              {/* <div className="empty-icon-box">📁</div> */}
              <h3>You haven&rsquo;t shared anything yet</h3>
              <p>Share notes, formula sheets, or helpful links with your classmates.</p>
              <div className="empty-actions">
                <Link to="/resources/new" className="btn-primary-pill">Share your first resource</Link>
              </div>
            </div>
          ) : (
            <div className="studyfetch-grid">
              {recentMine.map((r) => <ResourceCard key={r.id} resource={r} />)}
            </div>
          )}
        </section>
      )}

      {!loading && newFromOthers.length > 0 && (
        <section className="dash-section">
          <div className="dash-section-head">
            <h2>New in the library</h2>
            <Link to="/library" className="dash-section-link">Open the library →</Link>
          </div>
          <div className="studyfetch-grid">
            {newFromOthers.map((r) => <ResourceCard key={r.id} resource={r} />)}
          </div>
        </section>
      )}
    </div>
  );
}
