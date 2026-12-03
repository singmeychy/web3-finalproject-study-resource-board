import { useEffect, useState, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../api.js';
import ResourceCard from '../components/ResourceCard.jsx';
import { getMediaType } from '../utils/mediaHelper.js';
import {
  MonitorIllustration,
  SearchIcon,
  CheckCircleIcon,
  BookIcon,
  PlusIcon
} from '../components/Icons.jsx';

export default function Library() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const category = params.get('category') || '';

  const [text, setText] = useState(q);
  const [categories, setCategories] = useState([]);
  const [resources, setResources] = useState(null); // null = loading
  const [error, setError] = useState('');
  const [mediaFilter, setMediaFilter] = useState('all'); // 'all' | 'video' | 'document'

  const debounceTimerRef = useRef(null);

  // Sync input text when URL param 'q' changes externally
  useEffect(() => {
    setText(q);
  }, [q]);

  // Load 20 categories once
  useEffect(() => {
    api.categories()
      .then(setCategories)
      .catch(() => {});
  }, []);

  // Fetch resources whenever search query 'q' or 'category' changes
  useEffect(() => {
    setResources(null);
    setError('');
    api.list(q, category)
      .then(setResources)
      .catch((e) => setError(e.message));
  }, [q, category]);

  function updateParams(next) {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => {
      if (v) p.set(k, v);
      else p.delete(k);
    });
    setParams(p);
  }

  // Real-time live search as user types (solves Issue #1)
  function handleTextChange(val) {
    setText(val);
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    debounceTimerRef.current = setTimeout(() => {
      updateParams({ q: val.trim() });
    }, 280);
  }

  function onSearchSubmit(e) {
    e.preventDefault();
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    updateParams({ q: text.trim() });
  }

  function handleClear() {
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    setText('');
    setMediaFilter('all');
    setParams({});
  }

  const activeCategoryObj = categories.find((c) => String(c.id) === String(category));

  // Client-side media filter (video / document)
  const filteredResources = resources
    ? resources.filter((r) => {
        if (mediaFilter === 'video') return getMediaType(r.link) === 'video';
        if (mediaFilter === 'document') return getMediaType(r.link) === 'document';
        return true;
      })
    : [];

  const videoCount = resources ? resources.filter((r) => getMediaType(r.link) === 'video').length : 0;
  const docCount = resources ? resources.filter((r) => getMediaType(r.link) === 'document').length : 0;

  return (
    <div className="study-browse-page">
      {/* StudyFetch Hero Set Card */}
      <section className="study-hero-card">
        <div className="hero-left">
          <div className="hero-icon-container">
            <MonitorIllustration size={44} />
          </div>
          <div className="hero-details">
            <div className="hero-title-row">
              <h1 className="hero-title">
                {activeCategoryObj ? activeCategoryObj.name : 'Study Resource Library'}
              </h1>
            </div>

            <div className="hero-stats-row">
              <span className="stat-pill">
                <BookIcon size={14} />
                <strong>{resources ? resources.length : '...'}</strong> Total Resources
              </span>
              <span className="stat-pill">
                <CheckCircleIcon size={14} />
                <strong>{categories.length || 20}</strong> Categories
              </span>
              <span className="stat-pill accent-pill">
                {videoCount} Videos • {docCount} Documents
              </span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <Link to="/resources/new" className="hero-action-btn">
            <PlusIcon size={16} />
            <span>Share Resource</span>
          </Link>
        </div>
      </section>

      {/* Numbered Category Tabs (01 - 20) */}
      <section className="numbered-tabs-scroll-area">
        <div className="numbered-tabs-container" aria-label="Category filter">
          <button
            type="button"
            className={`numbered-tab ${!category ? 'active' : ''}`}
            onClick={() => updateParams({ category: '' })}
          >
            <span className="tab-num">ALL</span>
            <span className="tab-label">All Categories ({categories.length})</span>
          </button>

          {categories.map((c, idx) => {
            const tabNumber = String(idx + 1).padStart(2, '0');
            const isSelected = String(category) === String(c.id);
            return (
              <button
                key={c.id}
                type="button"
                className={`numbered-tab ${isSelected ? 'active' : ''}`}
                onClick={() => updateParams({ category: isSelected ? '' : c.id })}
                title={c.name}
              >
                <span className="tab-num">{tabNumber}</span>
                <span className="tab-label">{c.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Modern Search & Media Filter Controls */}
      <section className="search-filter-section">
        <div className="search-controls-row">
          <form className="study-search-bar" onSubmit={onSearchSubmit} role="search">
            <span className="search-input-icon"><SearchIcon size={18} /></span>
            <input
              id="q"
              type="search"
              value={text}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder="Live search by title, keyword, or concepts (e.g. calculus, algorithms, python, sql)..."
              autoComplete="off"
            />
            {text && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => {
                  setText('');
                  updateParams({ q: '' });
                }}
                title="Clear search"
              >
                ✕
              </button>
            )}
            <button type="submit" className="search-submit-btn">
              Search
            </button>
          </form>

          {/* Media Type Segmented Switch */}
          <div className="media-filter-segmented">
            <button
              type="button"
              className={`media-seg-btn ${mediaFilter === 'all' ? 'active' : ''}`}
              onClick={() => setMediaFilter('all')}
            >
              All Types ({resources ? resources.length : 0})
            </button>
            <button
              type="button"
              className={`media-seg-btn ${mediaFilter === 'video' ? 'active' : ''}`}
              onClick={() => setMediaFilter('video')}
            >
              Videos ({videoCount})
            </button>
            <button
              type="button"
              className={`media-seg-btn ${mediaFilter === 'document' ? 'active' : ''}`}
              onClick={() => setMediaFilter('document')}
            >
              Documents ({docCount})
            </button>
          </div>
        </div>

        {(q || category || mediaFilter !== 'all') && (
          <div className="active-filter-chips">
            <span className="chips-label">Filters active:</span>
            {q && (
              <span className="filter-chip">
                Keyword: &ldquo;{q}&rdquo;
                <button type="button" onClick={() => { setText(''); updateParams({ q: '' }); }}>✕</button>
              </span>
            )}
            {activeCategoryObj && (
              <span className="filter-chip">
                Category: {activeCategoryObj.name}
                <button type="button" onClick={() => updateParams({ category: '' })}>✕</button>
              </span>
            )}
            {mediaFilter !== 'all' && (
              <span className="filter-chip">
                Type: {mediaFilter === 'video' ? 'Videos only' : 'Documents only'}
                <button type="button" onClick={() => setMediaFilter('all')}>✕</button>
              </span>
            )}
            <button type="button" className="btn-clear-all" onClick={handleClear}>
              Reset all filters
            </button>
          </div>
        )}
      </section>

      {/* Main Results Section */}
      <section className="resources-grid-section">
        {error && (
          <div className="study-alert alert-error" role="alert">
            {error}
          </div>
        )}

        {!error && resources === null && (
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Loading study resources…</p>
          </div>
        )}

        {resources && filteredResources.length === 0 && (
          <div className="study-empty-card">
            <div className="empty-icon-box">🔍</div>
            <h3>No resources found</h3>
            <p>
              {q || category || mediaFilter !== 'all'
                ? 'No study materials matched your search query. Try typing different keywords or reset your filters.'
                : 'No published study resources in this category yet. Be the first to share one!'}
            </p>
            <div className="empty-actions">
              {(q || category || mediaFilter !== 'all') ? (
                <button type="button" className="btn-primary-pill" onClick={handleClear}>
                  Clear all filters
                </button>
              ) : (
                <Link to="/resources/new" className="btn-primary-pill">
                  Share a resource
                </Link>
              )}
            </div>
          </div>
        )}

        {resources && filteredResources.length > 0 && (
          <>
            <div className="results-header">
              <span className="results-count">
                Showing <strong>{filteredResources.length}</strong> {filteredResources.length === 1 ? 'study resource' : 'study resources'}
              </span>
            </div>

            <div className="studyfetch-grid">
              {filteredResources.map((r) => (
                <ResourceCard
                  key={r.id}
                  resource={r}
                />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
