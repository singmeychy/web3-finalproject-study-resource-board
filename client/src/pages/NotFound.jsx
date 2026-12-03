import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="study-empty-card not-found-card" style={{ maxWidth: 540, margin: '3rem auto' }}>
      <div className="empty-icon-box">🧭</div>
      <h2>Page Not Found (404)</h2>
      <p>We could not find the study page or resource you were looking for.</p>
      <div className="empty-actions">
        <Link to="/" className="btn-primary-pill">
          Back to JomnesHub
        </Link>
      </div>
    </div>
  );
}
