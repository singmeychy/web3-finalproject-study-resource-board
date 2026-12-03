import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { MascotIcon, SparklesIcon, BookIcon, ArrowRightIcon } from './Icons.jsx';

export default function RightCompanion({ open, onToggle }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  if (!open) return null;

  function handleQuickSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/library?q=${encodeURIComponent(query.trim())}`);
  }

  function handlePromptClick(targetPath) {
    navigate(targetPath);
  }

  return (
    <aside className="study-companion-panel">
      <div className="companion-header">
        <div className="companion-title">
          <span>Study Assistant</span>
        </div>
        <button
          type="button"
          className="companion-close-btn"
          onClick={onToggle}
          title="Collapse Assistant"
        >
          ✕
        </button>
      </div>

      <div className="companion-body">
        <div className="companion-hero">
          <div className="companion-mascot-wrapper">
            <MascotIcon size={76} />
          </div>
          <h3>How can I help?</h3>
          <p className="companion-subtitle">
            Find study guides, filter by subject, or share resources with your classmates.
          </p>
        </div>

        <div className="companion-prompts">
          <button
            type="button"
            className="prompt-pill"
            onClick={() => handlePromptClick('/library?category=1')}
          >
            <span className="prompt-icon"><SparklesIcon size={14} /></span>
            <span>Explore Programming resources</span>
          </button>

          <button
            type="button"
            className="prompt-pill"
            onClick={() => handlePromptClick('/library?category=2')}
          >
            <span className="prompt-icon"><BookIcon size={14} /></span>
            <span>View Mathematics guides</span>
          </button>

          <button
            type="button"
            className="prompt-pill"
            onClick={() => handlePromptClick(user ? '/resources/new' : '/login')}
          >
            <span className="prompt-icon">✍️</span>
            <span>Share a study resource</span>
          </button>

          {user && (
            <button
              type="button"
              className="prompt-pill"
              onClick={() => handlePromptClick('/my')}
            >
              <span className="prompt-icon">📁</span>
              <span>Manage my drafts & uploads</span>
            </button>
          )}
        </div>

        <div className="companion-tips-card">
          <div className="tips-badge">STUDY TIP</div>
          <p>
            Study resources support optional cover images (JPEG/PNG up to 2MB). You can also save resources as <strong>Draft</strong> while preparing them!
          </p>
        </div>
      </div>

      <div className="companion-footer">
        <form onSubmit={handleQuickSearch} className="companion-input-box">
          <input
            type="text"
            placeholder="Ask or search resources..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="companion-send-btn" title="Search">
            <ArrowRightIcon size={16} />
          </button>
        </form>
      </div>
    </aside>
  );
}
