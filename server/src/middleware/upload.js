const path = require('path');
const crypto = require('crypto');
const multer = require('multer');

const UPLOAD_DIR = path.join(__dirname, '..', '..', 'uploads');
const MAX_SIZE = 2 * 1024 * 1024; // 2 MB
const ALLOWED = { 'image/jpeg': '.jpg', 'image/png': '.png' };

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  // Server-generated filename: the client's name is never used.
  filename: (req, file, cb) =>
    cb(null, crypto.randomBytes(16).toString('hex') + ALLOWED[file.mimetype]),
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_SIZE, files: 1 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED[file.mimetype]) {
      const err = new Error('Only JPEG or PNG images are allowed.');
      err.status = 400;
      return cb(err);
    }
    cb(null, true);
  },
});

// Runs after multer: confirms the saved file's real bytes are JPEG or PNG
// (the declared MIME type alone can be faked by the client).
function checkImageSignature(req, res, next) {
  if (!req.file) return next();
  const fs = require('fs');
  const buf = Buffer.alloc(8);
  let fd;
  try {
    fd = fs.openSync(req.file.path, 'r');
    fs.readSync(fd, buf, 0, 8, 0);
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
  const isPng = buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const isJpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  if (!isPng && !isJpg) {
    fs.unlink(req.file.path, () => {});
    return res.status(400).json({ error: 'File content is not a valid JPEG or PNG image.' });
  }
  next();
}

module.exports = { upload, checkImageSignature, UPLOAD_DIR };
