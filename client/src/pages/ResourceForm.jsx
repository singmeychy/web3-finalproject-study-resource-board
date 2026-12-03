import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';
import { imageSrc } from '../components/ResourceCard.jsx';
import { BookIcon, SparklesIcon, ExternalLinkIcon, CheckCircleIcon } from '../components/Icons.jsx';

const MAX_BYTES = 2 * 1024 * 1024;

export default function ResourceForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const { user, showFlash } = useAuth();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    link: '',
    category_id: '',
    status: 'published'
  });
  const [currentImage, setCurrentImage] = useState(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [fileError, setFileError] = useState('');
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(editing);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.categories()
      .then(setCategories)
      .catch(() => setError('Could not load categories.'));
  }, []);

  useEffect(() => {
    if (!editing) return;
    api.get(id)
      .then((r) => {
        if (r.user_id !== user.id) {
          setError('You can only edit your own resources.');
          return;
        }
        setForm({
          title: r.title,
          description: r.description,
          link: r.link,
          category_id: String(r.category_id),
          status: r.status
        });
        setCurrentImage(r.image_filename);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id, editing, user]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  function onFile(e) {
    const f = e.target.files[0];
    setFileError('');
    setFile(null);
    setFilePreview(null);
    if (!f) return;
    if (!['image/jpeg', 'image/png'].includes(f.type)) {
      setFileError('Only JPEG or PNG images are allowed.');
      e.target.value = '';
      return;
    }
    if (f.size > MAX_BYTES) {
      setFileError('Image is too large (maximum 2 MB).');
      e.target.value = '';
      return;
    }
    setFile(f);
    const reader = new FileReader();
    reader.onload = (ev) => setFilePreview(ev.target.result);
    reader.readAsDataURL(f);
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    if (fileError) return;
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (file) fd.append('image', file);
    if (removeImage) fd.append('remove_image', 'true');

    setBusy(true);
    try {
      if (editing) {
        const data = await api.update(id, fd);
        showFlash('success', data.message);
        navigate(`/resources/${id}`);
      } else {
        const data = await api.create(fd);
        showFlash('success', data.message);
        navigate(`/resources/${data.id}`);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (notFound) {
    return (
      <div className="study-empty-card not-found-card">
        <div className="empty-icon-box">🔍</div>
        <h2>Resource not found</h2>
        <p>This resource does not exist or you do not have permission to edit it.</p>
        <Link to="/my" className="btn-primary-pill">Back to my resources</Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner" />
        <p>Loading resource…</p>
      </div>
    );
  }

  return (
    <div className="study-form-container">
      <div className="form-header-bar">
        <div className="form-header-title">
          <span className="form-badge-icon">
            <SparklesIcon size={18} />
          </span>
          <div>
            <h1>{editing ? 'Edit Study Resource' : 'Share a New Resource'}</h1>
            <p className="form-subtitle">
              {editing
                ? 'Update your resource notes, links, and status.'
                : 'Help fellow students by sharing guides, lecture notes, or useful tools.'}
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="study-alert alert-error" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="study-card-form" noValidate>
        {/* Title */}
        <div className="form-field-group">
          <label htmlFor="title" className="form-label">
            Title <span className="required-star">*</span>
          </label>
          <input
            id="title"
            type="text"
            className="form-input"
            value={form.title}
            onChange={set('title')}
            maxLength={120}
            placeholder="e.g. Complete Calculus III Exam Study Guide & Formula Sheet"
            required
          />
          <span className="field-hint">Max 120 characters</span>
        </div>

        {/* Category & Status Grid */}
        <div className="form-row-2">
          <div className="form-field-group">
            <label htmlFor="category_id" className="form-label">
              Category <span className="required-star">*</span>
            </label>
            <select
              id="category_id"
              className="form-select"
              value={form.category_id}
              onChange={set('category_id')}
              required
            >
              <option value="">Select subject category…</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="form-field-group">
            <label className="form-label">
              Publication Status
            </label>
            <div className="segmented-status-control">
              <button
                type="button"
                className={`status-segment-btn ${form.status === 'published' ? 'selected' : ''}`}
                onClick={() => setForm({ ...form, status: 'published' })}
              >
                <CheckCircleIcon size={14} />
                <span>Published</span>
              </button>
              <button
                type="button"
                className={`status-segment-btn ${form.status === 'draft' ? 'selected' : ''}`}
                onClick={() => setForm({ ...form, status: 'draft' })}
              >
                <BookIcon size={14} />
                <span>Draft (Private)</span>
              </button>
            </div>
            <span className="field-hint">
              {form.status === 'published'
                ? 'Visible to everyone browsing JomnesHub'
                : 'Visible only to you in My Resources'}
            </span>
          </div>
        </div>

        {/* Link */}
        <div className="form-field-group">
          <label htmlFor="link" className="form-label">
            Resource Link (URL) <span className="required-star">*</span>
          </label>
          <div className="input-with-icon">
            <span className="input-prefix-icon"><ExternalLinkIcon size={16} /></span>
            <input
              id="link"
              type="url"
              className="form-input"
              value={form.link}
              onChange={set('link')}
              placeholder="https://docs.google.com/... or https://github.com/..."
              required
            />
          </div>
          <span className="field-hint">Must begin with http:// or https:// (max 500 characters)</span>
        </div>

        {/* Description */}
        <div className="form-field-group">
          <label htmlFor="description" className="form-label">
            Description <span className="required-star">*</span>
          </label>
          <textarea
            id="description"
            rows="5"
            className="form-textarea"
            value={form.description}
            onChange={set('description')}
            placeholder="Write a clear summary of what this resource covers, why it's useful, and tips on how to study with it..."
            required
          />
        </div>

        {/* Image Upload */}
        <div className="form-field-group">
          <label htmlFor="image" className="form-label">
            Cover Image <span className="optional-tag">(Optional)</span>
          </label>

          {editing && currentImage && !removeImage && !filePreview && (
            <div className="current-image-preview-box">
              <img
                src={imageSrc(currentImage)}
                alt="Current resource cover"
                className="uploaded-thumbnail"
              />
              <div className="current-image-actions">
                <span className="image-filename-label">Current cover photo</span>
                <button
                  type="button"
                  className="btn-remove-photo"
                  onClick={() => setRemoveImage(true)}
                >
                  Remove current cover
                </button>
              </div>
            </div>
          )}

          {removeImage && (
            <div className="image-removed-notice">
              <span>Cover image will be removed upon saving.</span>
              <button
                type="button"
                className="btn-undo-remove"
                onClick={() => setRemoveImage(false)}
              >
                Undo
              </button>
            </div>
          )}

          {filePreview && (
            <div className="new-image-preview-box">
              <img src={filePreview} alt="Preview" className="uploaded-thumbnail" />
              <div className="preview-info">
                <span>New image selected</span>
                <button
                  type="button"
                  className="btn-remove-photo"
                  onClick={() => { setFile(null); setFilePreview(null); }}
                >
                  Cancel selection
                </button>
              </div>
            </div>
          )}

          <div className="dropzone-box">
            <input
              id="image"
              type="file"
              accept="image/jpeg,image/png"
              onChange={onFile}
              className="file-input-hidden"
            />
            <label htmlFor="image" className="dropzone-label">
              <span className="dropzone-icon">📷</span>
              <span className="dropzone-text">
                <strong>Click to choose a file</strong> or drag & drop here
              </span>
              <span className="dropzone-types">PNG or JPEG format (Maximum 2 MB)</span>
            </label>
          </div>

          {fileError && (
            <div className="field-error-notice" role="alert">
              {fileError}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="form-actions-row">
          <button
            type="submit"
            className="btn-primary-pill"
            disabled={busy}
          >
            {busy ? 'Saving...' : form.status === 'draft' ? 'Save as Draft' : editing ? 'Save Changes' : 'Publish Resource'}
            
          </button>
          <Link
            to={editing ? `/resources/${id}` : '/library'}
            className="btn-secondary-pill"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
