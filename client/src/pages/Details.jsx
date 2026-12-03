import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';
import { imageSrc } from '../components/ResourceCard.jsx';
import { getEmbedInfo } from '../utils/mediaHelper.js';
import {
  ExternalLinkIcon,
  EditIcon,
  TrashIcon,
  BookIcon
} from '../components/Icons.jsx';

export default function Details() {
  const { id } = useParams();
  const { user, showFlash } = useAuth();
  const navigate = useNavigate();
  const [resource, setResource] = useState(null);
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    api.get(id)
      .then(setResource)
      .catch((e) => {
        if (e.status === 404 || e.status === 400) setNotFound(true);
        else setError(e.message);
      });
  }, [id]);

  async function handleDelete() {
    if (!window.confirm('Are you sure you want to delete this resource? This action cannot be undone.')) return;
    try {
      await api.remove(id);
      showFlash('success', 'Resource deleted successfully.');
      navigate('/library');
    } catch (e) {
      setError(e.message);
    }
  }

  if (notFound) {
    return (
      <div className="study-empty-card not-found-card">
        <div className="empty-icon-box">🔍</div>
        <h2>Resource not found</h2>
        <p>This resource does not exist, was deleted, or is currently saved as a draft by another user.</p>
        <Link to="/library" className="btn-primary-pill">Back to Library</Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="study-alert alert-error" role="alert">
        {error}
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="loading-state">
        <div className="loading-spinner" />
        <p>Loading resource details…</p>
      </div>
    );
  }

  const isOwner = user && user.id === resource.user_id;
  const imgSrc = imageSrc(resource.image_filename);
  const mediaInfo = getEmbedInfo(resource.link);

  return (
    <div className="study-detail-page">
      <div className="detail-top-nav">
        <Link to="/library" className="back-link">
          ← Back to Library
        </Link>
      </div>

      <article className="study-detail-card">
        {/* Optional Cover Image (if none exists or fails to load, leave completely blank) */}
        {imgSrc && !imgError && (
          <div className="detail-image-wrapper">
            <img
              src={imgSrc}
              alt={resource.title}
              className="detail-main-img"
              onError={() => setImgError(true)}
            />
          </div>
        )}

        {/* Content header */}
        <div className="detail-header-section">
          <div className="detail-badges-row">
            <span className="pill-badge category-pill">{resource.category}</span>
            {mediaInfo.type === 'video' ? (
              <span className="pill-badge video-badge">Video Lesson</span>
            ) : (
              <span className="pill-badge doc-badge">Study Document</span>
            )}
            {resource.status === 'draft' ? (
              <span className="pill-badge draft-pill">Draft (Owner only)</span>
            ) : (
              <span className="pill-badge published-pill">Published</span>
            )}
          </div>

          <h1 className="detail-title">{resource.title}</h1>

          <div className="detail-author-row">
            <span className="author-avatar">{resource.owner ? resource.owner.slice(0, 2).toUpperCase() : '??'}</span>
            <div className="author-text">
              <span className="author-name">Shared by <strong>{resource.owner}</strong></span>
              <span className="author-date">Added on {new Date(resource.created_at).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
            </div>
          </div>
        </div>

        {/* Interactive Media Preview Section (Video Embed or Doc Showcase) */}
        <div className="detail-section media-preview-section">
          <h2 className="detail-section-title">
            <span>{mediaInfo.type === 'video' ? 'Video Lesson Preview' : 'Document Preview'}</span>
          </h2>

          {mediaInfo.type === 'video' && mediaInfo.isYouTube ? (
            <div className="video-responsive-wrapper detail-video-player">
              <iframe
                src={mediaInfo.embedUrl}
                title={resource.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="preview-iframe"
              />
            </div>
          ) : mediaInfo.type === 'video' ? (
            <div className="video-fallback-box">
              <video controls className="native-video-player" src={resource.link}>
                Your browser does not support video playback.
              </video>
            </div>
          ) : (
            <div className="doc-card-showcase detail-doc-showcase">
              <div className="doc-icon-circle">
                <BookIcon size={32} />
              </div>
              <div>
                <h3>{resource.title}</h3>
                <p className="doc-instruction">
                  Official course document and study guide. You can read the overview below or open the full document directly in a new window.
                </p>
                <a
                  href={resource.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-launch-ext-doc"
                >
                  <span>Open Full Document</span>
                  <ExternalLinkIcon size={16} />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Description */}
        <div className="detail-section">
          <h2 className="detail-section-title">
            <BookIcon size={18} />
            <span>Detailed Course Summary</span>
          </h2>
          <div className="detail-description-body">
            {resource.description}
          </div>
        </div>

        {/* Resource Link box */}
        <div className="detail-section">
          <h2 className="detail-section-title">
            <ExternalLinkIcon size={18} />
            <span>Resource Source & Link</span>
          </h2>
          <div className="detail-link-box">
            <div className="link-info">
              <span className="link-url-text">{resource.link}</span>
              <span className="link-sub">Click to visit the verified source material</span>
            </div>
            <a
              href={resource.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-open-link"
            >
              <span>Visit Source</span>
              <ExternalLinkIcon size={16} />
            </a>
          </div>
        </div>

        {/* Owner actions if logged in as the creator */}
        {isOwner && (
          <div className="detail-owner-actions">
            <div className="owner-note">
              <span>You created this study resource.</span>
            </div>
            <div className="owner-buttons">
              <Link to={`/resources/${resource.id}/edit`} className="btn-action-edit">
                <EditIcon size={15} />
                <span>Edit Resource</span>
              </Link>
              <button type="button" className="btn-action-delete" onClick={handleDelete}>
                <TrashIcon size={15} />
                <span>Delete</span>
              </button>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
