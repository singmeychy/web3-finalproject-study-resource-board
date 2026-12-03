import { useNavigate } from 'react-router-dom';

export function imageSrc(filename) {
  if (!filename) return null;
  if (filename.startsWith('http://') || filename.startsWith('https://') || filename.startsWith('data:')) {
    return filename;
  }
  return `/uploads/${filename}`;
}

export default function ResourceCard({ resource, children }) {
  const navigate = useNavigate();
  const imgSrc = imageSrc(resource.image_filename);

  function handleClick() {
    navigate(`/resources/${resource.id}`);
  }

  return (
    <article
      className="clean-study-card"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      title={`Click to view details for ${resource.title}`}
    >
      {/* Hero Image Section with Category Tag overlaid on the image */}
      {imgSrc && (
        <div className="clean-card-img-wrapper">
          <img
            src={imgSrc}
            alt={resource.title}
            className="clean-card-img"
            loading="lazy"
            onError={(e) => {
              if (e.target && e.target.parentElement) {
                e.target.parentElement.style.display = 'none';
              }
            }}
          />
          <div className="clean-card-img-overlay">
            <span className="clean-category-badge-overlay">{resource.category}</span>
            {resource.status === 'draft' && (
              <span className="clean-draft-badge-overlay">Draft</span>
            )}
          </div>
        </div>
      )}

      {/* Content Body: Starts directly with Title (No tag above title) */}
      <div className="clean-card-body">
        {/* If no hero image exists, show the category tag here as fallback */}
        {!imgSrc && (
          <div className="clean-card-no-img-badge-row">
            <span className="clean-category-badge-overlay">{resource.category}</span>
            {resource.status === 'draft' && (
              <span className="clean-draft-badge-overlay">Draft</span>
            )}
          </div>
        )}

        <h3 className="clean-card-title">
          {resource.title}
        </h3>

        <p className="clean-card-desc">
          {resource.description}
        </p>

        <div className="clean-card-bottom">
          <span className="clean-author">By <strong>{resource.owner}</strong></span>
          <span className="clean-view-hint">View details →</span>
        </div>

        {children && (
          <div
            className="clean-card-custom-actions"
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </div>
        )}
      </div>
    </article>
  );
}
