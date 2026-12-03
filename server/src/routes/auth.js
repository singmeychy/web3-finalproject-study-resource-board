const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../db');

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_RE = /^[A-Za-z0-9_]{3,30}$/;

// POST /api/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const username = String(req.body.username || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    const errors = [];
    if (!USERNAME_RE.test(username)) errors.push('Username must be 3-30 letters, numbers or underscores.');
    if (!EMAIL_RE.test(email) || email.length > 100) errors.push('Please enter a valid email address.');
    if (password.length < 8) errors.push('Password must be at least 8 characters.');
    if (errors.length) return res.status(400).json({ error: errors.join(' '), errors });

    const [dupes] = await pool.query(
      'SELECT username, email FROM users WHERE username = ? OR email = ?',
      [username, email]
    );
    if (dupes.length) {
      return res.status(409).json({ error: 'That username or email is already registered.' });
    }

    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
      [username, email, hash]
    );

    req.session.userId = result.insertId;
    req.session.username = username;
    res.status(201).json({ message: 'Account created. Welcome!', user: { id: result.insertId, username } });
  } catch (err) {
    // Race condition: unique index caught a duplicate
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'That username or email is already registered.' });
    }
    next(err);
  }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const identifier = String(req.body.identifier || '').trim();
    const password = String(req.body.password || '');
    if (!identifier || !password) {
      return res.status(400).json({ error: 'Please enter your username/email and password.' });
    }

    const [rows] = await pool.query(
      'SELECT id, username, password_hash FROM users WHERE username = ? OR email = ?',
      [identifier, identifier.toLowerCase()]
    );
    const user = rows[0];
    const ok = user && (await bcrypt.compare(password, user.password_hash));
    if (!ok) return res.status(401).json({ error: 'Incorrect username/email or password.' });

    req.session.regenerate((err) => {
      if (err) return next(err);
      req.session.userId = user.id;
      req.session.username = user.username;
      res.json({ message: 'Logged in successfully.', user: { id: user.id, username: user.username } });
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/logout
router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.json({ message: 'You have been logged out.' });
  });
});

// GET /api/auth/me  (lets the React app restore login state on page load)
router.get('/me', (req, res) => {
  if (!req.session.userId) return res.json({ user: null });
  res.json({ user: { id: req.session.userId, username: req.session.username } });
});

module.exports = router;
