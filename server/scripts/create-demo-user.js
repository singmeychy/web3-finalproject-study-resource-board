// Sets a real bcrypt hash for the seeded "demo" user (no plaintext is stored).
// Usage: npm run demo-user            (password defaults to "Demo1234")
//        npm run demo-user -- MyPass99
const bcrypt = require('bcryptjs');
const pool = require('../src/db');

(async () => {
  const password = process.argv[2] || 'Demo1234';
  const hash = await bcrypt.hash(password, 10);
  const [result] = await pool.query(
    'UPDATE users SET password_hash = ? WHERE username = ?',
    [hash, 'demo']
  );
  if (result.affectedRows === 0) {
    console.error('No "demo" user found. Run database/seed.sql first.');
    process.exitCode = 1;
  } else {
    console.log(`Demo account ready -> username: demo   password: ${password}`);
  }
  await pool.end();
})().catch((err) => {
  console.error('Failed:', err.message);
  process.exit(1);
});
