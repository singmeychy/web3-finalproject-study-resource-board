import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';
import ResourceCard from '../components/ResourceCard.jsx';
import {
  FolderIcon,
  PlusIcon,
  CheckCircleIcon,
  BookIcon,
  EditIcon,
  TrashIcon
} from '../components/Icons.jsx';

export default function MyResources() {
  const { user, showFlash } = useAuth();
  const [resources, setResources] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all' | 'published' | 'draft'
  const [error, setError] = useState('');

  useEffect(() => {
    api.mine()
      .then(setResources)
      .catch((e) => setError(e.message));
  }, []);

  async function handleDelete(r) {
    if (!window.confirm(`Delete "${r.title}"? This cannot be undone.`)) return;
    try {
      await api.remove(r.id);
      setResources((list) => list.filter((x) => x.id !== r.id));
      showFlash('success', `"${r.title}" was deleted.`);
    } catch (e) {
      setError(e.message);
    }
  }

  const publishedCount = resources ? resources.filter((r) => r.status === 'published').length : 0;
  const draftCount = resources ? resources.filter((r) => r.status === 'draft').length : 0;

  const filteredResources = resources
    ? resources.filter((r) => {
        if (filter === 'published') return r.status === 'published';
        if (filter === 'draft') return r.status === 'draft';
        return true;
      })
    : [];

  return (
    <div className="study-my-resources-page">
      {/* Header Set card */}
      <section className="study-hero-card">
        <div className="hero-left">
          <div className="hero-icon-container">
            <FolderIcon size={36} />
          </div>
          <div className="hero-details">
            <h1 className="hero-title">My Study Resources</h1>
            <p className="hero-desc">Manage your published study materials and in-progress drafts.</p>
            <div className="hero-stats-row">
              <span className="stat-pill">
                <strong>{resources ? resources.length : 0}</strong> Total Items
              </span>
              <span className="stat-pill">
                <CheckCircleIcon size={14} />
                <strong>{publishedCount}</strong> Published
              </span>
              <span className="stat-pill accent-pill">
                <BookIcon size={14} />
                <strong>{draftCount}</strong> Drafts
              </span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <Link to="/resources/new" className="hero-action-btn">
            <PlusIcon size={16} />
            <span>Share New Resource</span>
          </Link>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="my-filter-bar">
        <div className="filter-segmented-pill">
          <button
            type="button"
            className={`seg-pill-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Resources ({resources ? resources.length : 0})
          </button>
          <button
            type="button"
            className={`seg-pill-btn ${filter === 'published' ? 'active' : ''}`}
            onClick={() => setFilter('published')}
          >
            Published ({publishedCount})
          </button>
          <button
            type="button"
            className={`seg-pill-btn ${filter === 'draft' ? 'active' : ''}`}
            onClick={() => setFilter('draft')}
          >
            Drafts ({draftCount})
          </button>
        </div>
      </div>

      {error && (
        <div className="study-alert alert-error" role="alert">
          {error}
        </div>
      )}

      {!error && resources === null && (
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Loading your study resources…</p>
        </div>
      )}

      {resources && filteredResources.length === 0 && (
        <div className="study-empty-card">
          <div className="empty-icon-box">📁</div>
          <h3>
            {filter === 'all'
              ? 'You have not created any resources yet'
              : filter === 'published'
              ? 'No published resources'
              : 'No draft resources'}
          </h3>
          <p>
            {filter === 'all'
              ? 'Share notes, formula sheets, or helpful links with your study group.'
              : 'Switch tabs or create a new resource below.'}
          </p>
          <div className="empty-actions">
            <Link to="/resources/new" className="btn-primary-pill">
              Share a resource
            </Link>
          </div>
        </div>
      )}

      {resources && filteredResources.length > 0 && (
        <div className="studyfetch-grid">
          {filteredResources.map((r) => (
            <ResourceCard key={r.id} resource={r}>
              <div className="my-card-actions">
                <Link to={`/resources/${r.id}/edit`} className="btn-action-edit" title="Edit resource">
                  <EditIcon size={14} />
                  <span>Edit</span>
                </Link>
                <button
                  type="button"
                  className="btn-action-delete"
                  onClick={() => handleDelete(r)}
                  title="Delete resource"
                >
                  <TrashIcon size={14} />
                  <span>Delete</span>
                </button>
              </div>
            </ResourceCard>
          ))}
        </div>
      )}
    </div>
  );
}
