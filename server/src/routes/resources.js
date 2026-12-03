const express = require('express');
const fs = require('fs');
const path = require('path');
const pool = require('../db');
const { requireLogin } = require('../middleware/auth');
const { upload, checkImageSignature, UPLOAD_DIR } = require('../middleware/upload');

const router = express.Router();
const STATUSES = ['draft', 'published'];

const SELECT_BASE = `
  SELECT r.id, r.user_id, r.category_id, r.title, r.description, r.link, r.status,
         r.image_filename, r.created_at, r.updated_at,
         c.name AS category, u.username AS owner
  FROM resources r
  JOIN categories c ON c.id = r.category_id
  JOIN users u ON u.id = r.user_id`;

// Parse and validate a positive integer ID. Returns null if invalid.
function parseId(value) {
  return /^\d+$/.test(String(value)) && Number(value) > 0 ? Number(value) : null;
}

function removeImage(filename) {
  if (!filename) return;
  // basename() guards against any path tricks in stored values
  fs.unlink(path.join(UPLOAD_DIR, path.basename(filename)), () => {});
}

// Validates form fields; returns { errors, values }. Checks category exists in DB.
async function validateResource(body) {
  const title = String(body.title || '').trim();
  const description = String(body.description || '').trim();
  const link = String(body.link || '').trim();
  const status = String(body.status || '');
  const categoryId = parseId(body.category_id);
  const errors = [];

  if (!title) errors.push('Title is required.');
  else if (title.length > 120) errors.push('Title must be 120 characters or fewer.');
  if (!description) errors.push('Description is required.');
  if (!link) errors.push('Link is required.');
  else {
    let ok = false;
    try {
      const u = new URL(link);
      ok = (u.protocol === 'http:' || u.protocol === 'https:') && link.length <= 500;
    } catch (_) {}
    if (!ok) errors.push('Link must be a valid http(s) URL (max 500 characters).');
  }
  if (!STATUSES.includes(status)) errors.push('Status must be draft or published.');
  if (!categoryId) errors.push('Please choose a category.');
  else {
    const [cat] = await pool.query('SELECT id FROM categories WHERE id = ?', [categoryId]);
    if (!cat.length) errors.push('Selected category does not exist.');
  }
  return { errors, values: { title, description, link, status, categoryId } };
}

// GET /api/resources/categories
router.get('/categories', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT id, name FROM categories ORDER BY name');
    res.json(rows);
  } catch (err) { next(err); }
});

// GET /api/resources/mine   (must be declared before "/:id")
router.get('/mine', requireLogin, async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `${SELECT_BASE} WHERE r.user_id = ? ORDER BY r.updated_at DESC`,
      [req.session.userId]
    );
    res.json(rows);
  } catch (err) { next(err); }
});

// GET /api/resources?q=&category=   (published only)
router.get('/', async (req, res, next) => {
  try {
    const q = String(req.query.q || '').trim();
    const categoryId = req.query.category ? parseId(req.query.category) : null;
    if (req.query.category && !categoryId) {
      return res.status(400).json({ error: 'Invalid category.' });
    }

    const where = ["r.status = 'published'"];
    const params = [];
    if (q) {
      where.push('(r.title LIKE ? OR r.description LIKE ?)');
      const like = `%${q.replace(/[\\%_]/g, '\\$&')}%`;
      params.push(like, like);
    }
    if (categoryId) {
      where.push('r.category_id = ?');
      params.push(categoryId);
    }
    const [rows] = await pool.query(
      `${SELECT_BASE} WHERE ${where.join(' AND ')} ORDER BY r.created_at DESC`,
      params
    );
    res.json(rows);
  } catch (err) { next(err); }
});

// GET /api/resources/:id   (drafts visible only to their owner)
router.get('/:id', async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid resource ID.' });

    const [rows] = await pool.query(`${SELECT_BASE} WHERE r.id = ?`, [id]);
    const row = rows[0];
    const isOwner = row && req.session.userId === row.user_id;
    if (!row || (row.status === 'draft' && !isOwner)) {
      return res.status(404).json({ error: 'Resource not found. It may have been deleted or is not published.' });
    }
    res.json(row);
  } catch (err) { next(err); }
});

// POST /api/resources
router.post('/', requireLogin, upload.single('image'), checkImageSignature, async (req, res, next) => {
  try {
    const { errors, values } = await validateResource(req.body);
    if (errors.length) {
      if (req.file) removeImage(req.file.filename);
      return res.status(400).json({ error: errors.join(' '), errors });
    }
    const [result] = await pool.query(
      `INSERT INTO resources (user_id, category_id, title, description, link, status, image_filename)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.session.userId, values.categoryId, values.title, values.description, values.link,
       values.status, req.file ? req.file.filename : null]
    );
    res.status(201).json({ message: 'Resource created.', id: result.insertId });
  } catch (err) {
    if (req.file) removeImage(req.file.filename);
    next(err);
  }
});

// PUT /api/resources/:id   (owner only, enforced on the server)
router.put('/:id', requireLogin, upload.single('image'), checkImageSignature, async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      if (req.file) removeImage(req.file.filename);
      return res.status(400).json({ error: 'Invalid resource ID.' });
    }
    const [rows] = await pool.query('SELECT user_id, image_filename FROM resources WHERE id = ?', [id]);
    if (!rows.length) {
      if (req.file) removeImage(req.file.filename);
      return res.status(404).json({ error: 'Resource not found.' });
    }
    if (rows[0].user_id !== req.session.userId) {
      if (req.file) removeImage(req.file.filename);
      return res.status(403).json({ error: 'You can only edit your own resources.' });
    }

    const { errors, values } = await validateResource(req.body);
    if (errors.length) {
      if (req.file) removeImage(req.file.filename);
      return res.status(400).json({ error: errors.join(' '), errors });
    }

    const removeFlag = req.body.remove_image === 'true';
    let image = rows[0].image_filename;
    if (req.file) image = req.file.filename;
    else if (removeFlag) image = null;

    // user_id in WHERE is a second ownership guard at the SQL level
    await pool.query(
      `UPDATE resources SET category_id = ?, title = ?, description = ?, link = ?, status = ?, image_filename = ?
       WHERE id = ? AND user_id = ?`,
      [values.categoryId, values.title, values.description, values.link, values.status, image,
       id, req.session.userId]
    );
    if (image !== rows[0].image_filename) removeImage(rows[0].image_filename);
    res.json({ message: 'Resource updated.' });
  } catch (err) {
    if (req.file) removeImage(req.file.filename);
    next(err);
  }
});

// DELETE /api/resources/:id   (owner only)
router.delete('/:id', requireLogin, async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid resource ID.' });

    const [rows] = await pool.query('SELECT user_id, image_filename FROM resources WHERE id = ?', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Resource not found.' });
    if (rows[0].user_id !== req.session.userId) {
      return res.status(403).json({ error: 'You can only delete your own resources.' });
    }
    await pool.query('DELETE FROM resources WHERE id = ? AND user_id = ?', [id, req.session.userId]);
    removeImage(rows[0].image_filename);
    res.json({ message: 'Resource deleted.' });
  } catch (err) { next(err); }
});

module.exports = router;
