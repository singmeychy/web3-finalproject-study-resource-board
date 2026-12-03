const path = require('path');
const fs = require('fs');
const zlib = require('zlib');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const pool = require('../src/db');

const UPLOADS_DIR = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Helper to generate a valid, beautiful 640x360 PNG image with gradient and academic styling
function generateShowcasePng(filepath, title, categoryName, r1, g1, b1, r2, g2, b2) {
  const width = 640;
  const height = 360;

  function chunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const t = Buffer.from(type, 'ascii');
    const crcVal = zlib.crc32(Buffer.concat([t, data]));
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crcVal >>> 0, 0);
    return Buffer.concat([len, t, data, crc]);
  }

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8; // 8 bits per channel
  ihdrData[9] = 2; // Color type 2: RGB
  const ihdr = chunk('IHDR', ihdrData);

  const raw = Buffer.alloc(height * (1 + width * 3));

  for (let y = 0; y < height; y++) {
    const rowStart = y * (1 + width * 3);
    raw[rowStart] = 0; // Filter: None
    const ty = y / height;

    for (let x = 0; x < width; x++) {
      const tx = x / width;
      const px = rowStart + 1 + x * 3;

      // Base academic gradient
      const factor = (tx * 0.4 + ty * 0.6);
      let r = Math.round(r1 + (r2 - r1) * factor);
      let g = Math.round(g1 + (g2 - g1) * factor);
      let b = Math.round(b1 + (b2 - b1) * factor);

      // Card border frame (outer margin 24px)
      if (x < 24 || x > width - 24 || y < 24 || y > height - 24) {
        r = Math.min(255, Math.round(r * 0.85));
        g = Math.min(255, Math.round(g * 0.85));
        b = Math.min(255, Math.round(b * 0.85));
      } else if (
        (x === 24 || x === width - 24 || y === 24 || y === height - 24) ||
        (x === 36 || x === width - 36 || y === 36 || y === height - 36)
      ) {
        // Double fine border
        r = Math.min(255, r + 45);
        g = Math.min(255, g + 45);
        b = Math.min(255, b + 45);
      }

      // Decorative top badge header strip
      if (y >= 44 && y <= 84 && x >= 44 && x <= 260) {
        r = Math.round(r * 0.7 + 30);
        g = Math.round(g * 0.7 + 45);
        b = Math.round(b * 0.7 + 38);
      }

      // Bottom media showcase accent band
      if (y >= height - 70 && y <= height - 44 && x >= 44 && x <= width - 44) {
        r = Math.min(255, r + 20);
        g = Math.min(255, g + 25);
        b = Math.min(255, b + 22);
      }

      // Subtle academic grid dots
      if (x % 32 === 0 && y % 32 === 0 && x > 44 && x < width - 44 && y > 90 && y < height - 80) {
        r = Math.min(255, r + 35);
        g = Math.min(255, g + 35);
        b = Math.min(255, b + 35);
      }

      raw[px] = Math.max(0, Math.min(255, r));
      raw[px + 1] = Math.max(0, Math.min(255, g));
      raw[px + 2] = Math.max(0, Math.min(255, b));
    }
  }

  const idat = chunk('IDAT', zlib.deflateSync(raw));
  const iend = chunk('IEND', Buffer.alloc(0));
  const pngBuffer = Buffer.concat([sig, ihdr, idat, iend]);

  fs.writeFileSync(filepath, pngBuffer);
}

// 20 Academic Categories with color schemes
const CATEGORIES_DATA = [
  { name: 'Computer Science & Programming', colors: [43, 76, 63, 25, 45, 38] },
  { name: 'Mathematics & Calculus', colors: [48, 64, 86, 30, 42, 60] },
  { name: 'Artificial Intelligence & Machine Learning', colors: [74, 53, 90, 45, 30, 60] },
  { name: 'Web & Frontend Development', colors: [40, 78, 85, 24, 50, 56] },
  { name: 'Data Science & Analytics', colors: [55, 75, 45, 35, 52, 28] },
  { name: 'Computer Systems & Architecture', colors: [70, 60, 50, 45, 38, 30] },
  { name: 'Cybersecurity & Cryptography', colors: [35, 45, 55, 20, 28, 36] },
  { name: 'Database Systems & SQL', colors: [50, 70, 75, 30, 48, 52] },
  { name: 'Physics & Mechanics', colors: [60, 50, 75, 38, 30, 50] },
  { name: 'Chemistry & Molecular Biology', colors: [45, 75, 65, 28, 50, 42] },
  { name: 'Electrical Engineering & Circuits', colors: [80, 65, 45, 55, 42, 28] },
  { name: 'Software Engineering & DevOps', colors: [42, 68, 60, 26, 46, 40] },
  { name: 'Algorithms & Data Structures', colors: [45, 60, 80, 28, 38, 54] },
  { name: 'Economics & Financial Markets', colors: [75, 68, 48, 50, 45, 30] },
  { name: 'Business & Product Strategy', colors: [65, 55, 60, 42, 34, 38] },
  { name: 'Statistics & Probability', colors: [52, 72, 68, 32, 48, 45] },
  { name: 'UI/UX Design & HCI', colors: [78, 52, 68, 52, 32, 45] },
  { name: 'Cloud Computing & Distributed Systems', colors: [44, 62, 82, 26, 40, 56] },
  { name: 'Operating Systems & Linux Kernel', colors: [50, 50, 55, 32, 32, 36] },
  { name: 'Computer Networking & Protocols', colors: [40, 70, 70, 24, 46, 46] }
];

module.exports = { CATEGORIES_DATA, generateShowcasePng, UPLOADS_DIR };

