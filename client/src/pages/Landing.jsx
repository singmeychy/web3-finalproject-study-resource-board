import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { api } from '../api.js';
import SiteNavbar from '../components/SiteNavbar.jsx';
import {
  MascotIcon,
  ArrowRightIcon,
  BookIcon,
  SparklesIcon,
  CheckCircleIcon,
  FolderIcon,
  SearchIcon,
  CardIllustrations
} from '../components/Icons.jsx';

export default function Landing() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [resourceCount, setResourceCount] = useState(200);

  useEffect(() => {
    api.categories()
      .then(setCategories)
      .catch(() => {});

    api.list()
      .then((data) => {
        if (data && data.length) setResourceCount(data.length);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="landing-wrapper">
      {/* Landing Top Navigation Bar */}
      <SiteNavbar />

      {/* Hero Section */}
      <section className="landing-hero-section">
        <div className="landing-hero-container">
          <div className="hero-pill-announcement">
            <span className="pill-sparkle"><SparklesIcon size={14} /></span>
            <span>The Student Study Resource Hub</span>
            <span className="pill-sparkle"><SparklesIcon size={14} /></span>
          </div>

          <h1 className="landing-hero-headline">
            Study smarter, share faster, <br />
            <span className="headline-highlight">excel together.</span>
          </h1>

          <p className="landing-hero-subtext">
            Discover peer-reviewed lecture notes, exam formula sheets, and study guides across
            Programming, Mathematics, and Computer Science. All organized into published study sets or private drafts.
          </p>

          <div className="landing-hero-buttons">
            <Link to="/library" className="btn-hero-primary">
              <span>Explore the Library</span>
              <ArrowRightIcon size={18} />
            </Link>
            {!user ? (
              <Link to="/register" className="btn-hero-secondary">
                <span>Create Student Account</span>
              </Link>
            ) : (
              <Link to="/resources/new" className="btn-hero-secondary">
                <span>Share a Resource</span>
              </Link>
            )}
          </div>

          {/* Quick Metrics */}
          <div className="landing-metrics-row">
            <div className="metric-box">
              <span className="metric-number">{resourceCount}+</span>
              <span className="metric-label">Study Resources</span>
            </div>
            <div className="metric-divider" />
            <div className="metric-box">
              <span className="metric-number">{categories.length || 5}</span>
              <span className="metric-label">Subject Categories</span>
            </div>
            <div className="metric-divider" />
            <div className="metric-box">
              <span className="metric-number">100%</span>
              <span className="metric-label">Open Student Sharing</span>
            </div>
          </div>
        </div>

        {/* Hero Interactive App Preview Mockup */}
        <div className="landing-mockup-wrapper">
          <div className="landing-mockup-card">
            <div className="mockup-top-bar">
              <div className="mockup-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <div className="mockup-address">jomneshub.edu/library</div>
              <div className="mockup-action-tag">Interactive Preview</div>
            </div>

            <div className="mockup-inner-content">
              <div className="mockup-banner">
                <div className="mockup-badge">
                  <CheckCircleIcon size={14} />
                  <span>Ready for Finals 2026</span>
                </div>
                <h3>Start exploring curated resources right away</h3>
                <p>Click below to jump directly into the full resource library and search tools.</p>
                <button
                  type="button"
                  className="btn-mockup-launch"
                  onClick={() => navigate('/library')}
                >
                  <span>Open the Library</span>
                  <ArrowRightIcon size={16} />
                </button>
              </div>

              {/* Sample Mini Cards */}
              <div className="mockup-cards-grid">
                <div className="mockup-mini-card theme-green" onClick={() => navigate('/library?category=1')}>
                  <div className="mini-card-icon">
                    <CardIllustrations type="green" size={36} />
                  </div>
                  <div>
                    <span className="mini-tag">Programming</span>
                    <h4>Algorithms & Data Structures</h4>
                    <p className="mini-desc">Complete cheat sheet for sorting, graphs, and Big-O complexity.</p>
                  </div>
                </div>

                <div className="mockup-mini-card theme-yellow" onClick={() => navigate('/library?category=2')}>
                  <div className="mini-card-icon">
                    <CardIllustrations type="yellow" size={36} />
                  </div>
                  <div>
                    <span className="mini-tag">Mathematics</span>
                    <h4>Calculus III & Linear Algebra</h4>
                    <p className="mini-desc">Vector calculus, matrix transformation notes and practice problems.</p>
                  </div>
                </div>

                <div className="mockup-mini-card theme-purple" onClick={() => navigate('/library?category=3')}>
                  <div className="mini-card-icon">
                    <CardIllustrations type="purple" size={36} />
                  </div>
                  <div>
                    <span className="mini-tag">Systems</span>
                    <h4>Computer Organization</h4>
                    <p className="mini-desc">Assembly instructions, pipelining, and virtual memory diagrams.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Showcase Section */}
      <section id="features" className="landing-features-section">
        <div className="section-header-block">
          <span className="section-eyebrow">CORE CAPABILITIES</span>
          <h2 className="section-heading">Everything you need to master your courses</h2>
          <p className="section-subheading">
            Built with a clean academic design, robust database-backed security, and seamless sharing workflows.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <SearchIcon size={24} />
            </div>
            <h3>Instant Search & Filter</h3>
            <p>
              Find guides in seconds. Search by keyword or filter down by academic topics with StudyFetch-style numbered tabs.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <FolderIcon size={24} />
            </div>
            <h3>Draft & Publish Modes</h3>
            <p>
              Work on notes privately in Draft status until you&apos;re ready. When published, your entire class can benefit.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <SparklesIcon size={24} />
            </div>
            <h3>Cover Image Uploads</h3>
            <p>
              Attach diagrams, cheatsheet photos, or infographics (PNG/JPEG up to 2MB) with verified binary signature checks.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <BookIcon size={24} />
            </div>
            <h3>Owner-Guarded Editing</h3>
            <p>
              Full control over your contributions. Edit descriptions, change links, or remove resources safely at any time.
            </p>
          </div>
        </div>
      </section>

      {/* Subject Categories Section */}
      <section id="subjects" className="landing-subjects-section">
        <div className="section-header-block">
          <span className="section-eyebrow">EXPLORE BY SUBJECT</span>
          <h2 className="section-heading">Curated across all essential study fields</h2>
        </div>

        <div className="subjects-chips-container">
          {categories.map((c, i) => (
            <Link
              key={c.id}
              to={`/library?category=${c.id}`}
              className="subject-chip-card"
            >
              <span className="chip-number">0{i + 1}</span>
              <span className="chip-title">{c.name}</span>
              <span className="chip-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="landing-cta-banner">
        <div className="cta-banner-content">
          <div className="cta-mascot">
            <MascotIcon size={42} />
          </div>
          <h2>Ready to explore your study sets?</h2>
          <p>
            Dive straight into the library or log in to create and manage your own resources.
          </p>
          <div className="cta-banner-buttons">
            <Link to="/library" className="btn-hero-primary">
              <span>Explore the Library</span>
              <ArrowRightIcon size={18} />
            </Link>
            {!user && (
              <Link to="/login" className="btn-hero-secondary">
                <span>Sign in</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Landing Footer */}
      <footer className="landing-footer">
        <div className="footer-container">
          <div className="footer-left">
            <div className="footer-brand">
              <MascotIcon size={18} />
              <span>JomnesHub</span>
            </div>
            <p className="footer-copy">
              Study Resource Board — INFO 653 Final Project. Built with Node.js, Express, MySQL & React.
            </p>
          </div>
          <div className="footer-right">
            <Link to="/library">Library</Link>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
            <a href="#features">Features</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

