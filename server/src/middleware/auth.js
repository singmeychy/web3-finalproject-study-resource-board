// Blocks the request unless a user is logged in (session-based).
function requireLogin(req, res, next) {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({ error: 'Please log in to do that.' });
  }
  next();
}

module.exports = { requireLogin };
