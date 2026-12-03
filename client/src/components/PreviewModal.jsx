import { useEffect } from 'react';
import { getEmbedInfo } from '../utils/mediaHelper.js';
import { ExternalLinkIcon, BookIcon } from './Icons.jsx';

export default function PreviewModal({ resource, onClose }) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!resource) return null;

  const info = getEmbedInfo(resource.link);

  return (
    <div className="preview-modal-backdrop" onClick={onClose}>
      <div className="preview-modal-dialog" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="preview-modal-header">
          <div className="header-tags">
            <span className="pill-badge category-pill">{resource.category}</span>
            {info.type === 'video' ? (
              <span className="pill-badge video-badge">Video Lesson</span>
            ) : (
              <span className="pill-badge doc-badge">Study Document</span>
            )}
          </div>
          <button type="button" className="btn-close-modal" onClick={onClose} title="Close preview">
            ✕
          </button>
        </div>

        {/* Modal Title */}
        <h2 className="preview-modal-title">{resource.title}</h2>

        {/* Media Player / Document Frame */}
        <div className="preview-media-container">
          {info.type === 'video' ? (
            info.isYouTube ? (
              <div className="video-responsive-wrapper">
                <iframe
                  src={info.embedUrl}
                  title={resource.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="preview-iframe"
                />
              </div>
            ) : (
              <div className="video-fallback-box">
                <video controls className="native-video-player" src={resource.link}>
                  Your browser does not support the video tag.
                </video>
              </div>
            )
          ) : (
            <div className="doc-preview-container">
              {info.isPdf ? (
                <iframe
                  src={info.googleViewerUrl}
                  title={resource.title}
                  className="preview-doc-iframe"
                />
              ) : (
                <div className="doc-card-showcase">
                  <div className="doc-icon-circle">
                    <BookIcon size={36} />
                  </div>
                  <h3>{resource.title}</h3>
                  <p className="doc-link-display">{resource.link}</p>
                  <p className="doc-instruction">
                    This document is hosted on an external academic repository. You can preview the resource details below or open the full document directly in a new tab.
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
              )}
            </div>
          )}
        </div>

        {/* Description body */}
        <div className="preview-modal-body">
          <h4>About this resource</h4>
          <p className="preview-description-text">{resource.description}</p>
        </div>

        {/* Modal Footer */}
        <div className="preview-modal-footer">
          <span className="modal-author-note">Shared by <strong>{resource.owner}</strong></span>
          <div className="modal-footer-actions">
            <a
              href={resource.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-modal-open-link"
            >
              <span>Open on Original Site</span>
              <ExternalLinkIcon size={14} />
            </a>
            <button type="button" className="btn-modal-close" onClick={onClose}>
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

