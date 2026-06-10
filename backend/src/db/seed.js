import { getDb, dbGet, dbRun } from './schema.js';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';

const db = await getDb();

// ── Demo user ─────────────────────────────────────────────────────────────────
const demoHash = await bcrypt.hash('demo123', 10);
const demoExists = dbGet(db, 'SELECT id FROM users WHERE email = ?', ['demo@callofcoders.io']);
if (!demoExists) {
  dbRun(db, `INSERT INTO users (id, username, email, password_hash, learning_points, level, xp, subscription_status, trial_start)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [uuidv4(), 'CodeRecruit', 'demo@callofcoders.io', demoHash, 200, 1, 0, 'trial', new Date().toISOString()]);
  console.log('✓ Demo user: demo@callofcoders.io / demo123');
} else {
  console.log('· Demo user already exists');
}

// ── Alpha (premium member) ────────────────────────────────────────────────────
const alphaHash = await bcrypt.hash('alpha123', 10);
const alphaExists = dbGet(db, 'SELECT id FROM users WHERE email = ?', ['alpha@callofcoders.io']);
if (!alphaExists) {
  dbRun(db, `INSERT INTO users (id, username, email, password_hash, learning_points, level, xp,
    subscription_status, trial_start, avatar_class)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [uuidv4(), 'Alpha', 'alpha@callofcoders.io', alphaHash, 9999, 10, 9999, 'premium', new Date().toISOString(), 'mage']);
  console.log('✓ Alpha user: alpha@callofcoders.io / alpha123  [PREMIUM]');
} else {
  // Always ensure Alpha is premium
  dbRun(db, `UPDATE users SET subscription_status = 'premium', learning_points = 9999, level = 10, xp = 9999 WHERE email = ?`,
    ['alpha@callofcoders.io']);
  console.log('· Alpha user updated to premium');
}

// ── Admin user ─────────────────────────────────────────────────────────────────
const adminHash = await bcrypt.hash('admin123', 10);
const adminExists = dbGet(db, 'SELECT id FROM users WHERE email = ?', ['admin@callofcoders.io']);
if (!adminExists) {
  dbRun(db, `INSERT INTO users (id, username, email, password_hash, learning_points, level, xp,
    subscription_status, trial_start, is_admin, avatar_class)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [uuidv4(), 'Admin', 'admin@callofcoders.io', adminHash, 9999, 99, 99999, 'premium', new Date().toISOString(), 1, 'admin']);
  console.log('✓ Admin user: admin@callofcoders.io / admin123  [ADMIN]');
} else {
  dbRun(db, `UPDATE users SET is_admin = 1, subscription_status = 'premium' WHERE email = ?`, ['admin@callofcoders.io']);
  console.log('· Admin user ensured');
}

console.log('\nSeed complete.');
