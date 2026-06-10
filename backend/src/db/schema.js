/**
 * Database abstraction — works with BOTH:
 *   1. sql.js (local dev, no env vars needed)
 *   2. Turso / libsql (production cloud SQLite)
 *
 * Set TURSO_URL + TURSO_TOKEN env vars to use Turso.
 * Leave them unset to fall back to local sql.js.
 */

import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH   = path.join(__dirname, '../../data/callofcoders.db');

let _db = null;       // sql.js instance  (local)
let _turso = null;    // libsql client    (cloud)
let _mode = null;     // 'turso' | 'sqljs'

// ── Bootstrap ───────────────────────────────────────────────────────────────
export async function getDb() {
  if (_db || _turso) return _db || _turso;

  if (process.env.TURSO_URL && process.env.TURSO_TOKEN) {
    // ── Cloud (Turso / libsql) ──────────────────────────────────────────────
    const { createClient } = await import('@libsql/client');
    _turso = createClient({
      url:       process.env.TURSO_URL,
      authToken: process.env.TURSO_TOKEN,
    });
    _mode = 'turso';
    await initSchemaTurso();
    console.log('🌐 Connected to Turso (cloud SQLite)');
  } else {
    // ── Local (sql.js) ─────────────────────────────────────────────────────
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    const initSqlJs = (await import('sql.js')).default;
    const SQL = await initSqlJs();
    if (fs.existsSync(DB_PATH)) {
      _db = new SQL.Database(fs.readFileSync(DB_PATH));
    } else {
      _db = new SQL.Database();
    }
    _mode = 'sqljs';
    initSchemaLocal();
    persistDb();
    console.log('💾 Using local sql.js database');
  }

  return _db || _turso;
}

// ── Persist sql.js DB to disk ────────────────────────────────────────────────
export function persistDb() {
  if (_mode !== 'sqljs' || !_db) return;
  try {
    fs.writeFileSync(DB_PATH, Buffer.from(_db.export()));
  } catch (e) {
    console.error('DB persist error:', e.message);
  }
}

// ── Universal query helpers ──────────────────────────────────────────────────
export async function dbGetAsync(sql, params = []) {
  if (_mode === 'turso') {
    const rs = await _turso.execute({ sql, args: params });
    if (!rs.rows.length) return undefined;
    return Object.fromEntries(rs.columns.map((c, i) => [c, rs.rows[0][i]]));
  }
  // sql.js sync
  const stmt = _db.prepare(sql);
  stmt.bind(params);
  const row = stmt.step() ? stmt.getAsObject() : undefined;
  stmt.free();
  return row;
}

export async function dbAllAsync(sql, params = []) {
  if (_mode === 'turso') {
    const rs = await _turso.execute({ sql, args: params });
    return rs.rows.map(row => Object.fromEntries(rs.columns.map((c, i) => [c, row[i]])));
  }
  const stmt = _db.prepare(sql);
  const rows = [];
  stmt.bind(params);
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

export async function dbRunAsync(sql, params = []) {
  if (_mode === 'turso') {
    await _turso.execute({ sql, args: params });
    return;
  }
  _db.run(sql, params);
  persistDb();
}

// ── Sync wrappers (used by existing routes — delegate to async) ──────────────
// These keep all existing route code working without changes.
// They store a pending promise reference; routes using await will resolve correctly.
export function dbGet(db, sql, params = []) {
  // For sql.js mode, run synchronously
  if (_mode === 'sqljs') {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const row = stmt.step() ? stmt.getAsObject() : undefined;
    stmt.free();
    return row;
  }
  // Turso: return a promise — callers must await
  return dbGetAsync(sql, params);
}

export function dbAll(db, sql, params = []) {
  if (_mode === 'sqljs') {
    const stmt = db.prepare(sql);
    const rows = [];
    stmt.bind(params);
    while (stmt.step()) rows.push(stmt.getAsObject());
    stmt.free();
    return rows;
  }
  return dbAllAsync(sql, params);
}

export function dbRun(db, sql, params = []) {
  if (_mode === 'sqljs') {
    db.run(sql, params);
    persistDb();
    return;
  }
  // Fire-and-forget for Turso in sync context
  // Routes should use await dbRunAsync() for Turso writes
  return dbRunAsync(sql, params);
}

// ── Schema — Turso (async) ───────────────────────────────────────────────────
async function initSchemaTurso() {
  const tables = [
    `CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
      learning_points INTEGER DEFAULT 100, level INTEGER DEFAULT 1,
      xp INTEGER DEFAULT 0, streak INTEGER DEFAULT 0,
      last_active TEXT, subscription_status TEXT DEFAULT 'trial',
      trial_start TEXT, github_token TEXT, github_username TEXT,
      github_repo TEXT, is_admin INTEGER DEFAULT 0,
      is_banned INTEGER DEFAULT 0, ban_reason TEXT,
      avatar_class TEXT DEFAULT 'warrior',
      selected_course TEXT DEFAULT 'python-fundamentals',
      preferred_lang TEXT DEFAULT 'python',
      created_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS user_progress (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, stage_id TEXT NOT NULL,
      challenge_id TEXT NOT NULL, status TEXT DEFAULT 'locked',
      attempts INTEGER DEFAULT 0, hints_used INTEGER DEFAULT 0,
      code_submitted TEXT, completed_at TEXT, UNIQUE(user_id, challenge_id)
    )`,
    `CREATE TABLE IF NOT EXISTS side_quest_progress (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, quest_id TEXT NOT NULL,
      status TEXT DEFAULT 'available', attempts INTEGER DEFAULT 0,
      hints_used INTEGER DEFAULT 0, code_submitted TEXT, completed_at TEXT,
      UNIQUE(user_id, quest_id)
    )`,
    `CREATE TABLE IF NOT EXISTS hint_usage (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, challenge_id TEXT NOT NULL,
      hint_index INTEGER NOT NULL, points_spent INTEGER NOT NULL,
      used_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS ad_views (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, ad_type TEXT NOT NULL,
      viewed_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS code_submissions (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, challenge_id TEXT NOT NULL,
      code TEXT NOT NULL, language TEXT NOT NULL, passed INTEGER DEFAULT 0,
      test_results TEXT, submitted_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS github_deployments (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, stage_id TEXT NOT NULL,
      repo_url TEXT, pages_url TEXT, deployed_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS forum_posts (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, username TEXT NOT NULL,
      stage_id TEXT, challenge_id TEXT, category TEXT NOT NULL DEFAULT 'general',
      title TEXT NOT NULL, body TEXT NOT NULL, votes INTEGER DEFAULT 0,
      is_solved INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS forum_replies (
      id TEXT PRIMARY KEY, post_id TEXT NOT NULL, user_id TEXT NOT NULL,
      username TEXT NOT NULL, body TEXT NOT NULL, votes INTEGER DEFAULT 0,
      is_answer INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS forum_votes (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, target_id TEXT NOT NULL,
      target_type TEXT NOT NULL, value INTEGER NOT NULL,
      UNIQUE(user_id, target_id)
    )`,
  ];

  for (const sql of tables) {
    await _turso.execute(sql);
  }

  // Safe column additions
  const alterations = [
    `ALTER TABLE users ADD COLUMN is_admin INTEGER DEFAULT 0`,
    `ALTER TABLE users ADD COLUMN is_banned INTEGER DEFAULT 0`,
    `ALTER TABLE users ADD COLUMN ban_reason TEXT`,
    `ALTER TABLE users ADD COLUMN avatar_class TEXT DEFAULT 'warrior'`,
    `ALTER TABLE users ADD COLUMN selected_course TEXT DEFAULT 'python-fundamentals'`,
    `ALTER TABLE users ADD COLUMN preferred_lang TEXT DEFAULT 'python'`,
  ];
  for (const sql of alterations) {
    try { await _turso.execute(sql); } catch {}
  }
}

// ── Schema — sql.js (sync) ───────────────────────────────────────────────────
function initSchemaLocal() {
  _db.run(`PRAGMA foreign_keys = ON;`);

  const tables = [
    `CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
      learning_points INTEGER DEFAULT 100, level INTEGER DEFAULT 1,
      xp INTEGER DEFAULT 0, streak INTEGER DEFAULT 0,
      last_active TEXT, subscription_status TEXT DEFAULT 'trial',
      trial_start TEXT, github_token TEXT, github_username TEXT,
      github_repo TEXT, is_admin INTEGER DEFAULT 0,
      is_banned INTEGER DEFAULT 0, ban_reason TEXT,
      avatar_class TEXT DEFAULT 'warrior',
      selected_course TEXT DEFAULT 'python-fundamentals',
      preferred_lang TEXT DEFAULT 'python',
      created_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS user_progress (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, stage_id TEXT NOT NULL,
      challenge_id TEXT NOT NULL, status TEXT DEFAULT 'locked',
      attempts INTEGER DEFAULT 0, hints_used INTEGER DEFAULT 0,
      code_submitted TEXT, completed_at TEXT, UNIQUE(user_id, challenge_id)
    )`,
    `CREATE TABLE IF NOT EXISTS side_quest_progress (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, quest_id TEXT NOT NULL,
      status TEXT DEFAULT 'available', attempts INTEGER DEFAULT 0,
      hints_used INTEGER DEFAULT 0, code_submitted TEXT, completed_at TEXT,
      UNIQUE(user_id, quest_id)
    )`,
    `CREATE TABLE IF NOT EXISTS hint_usage (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, challenge_id TEXT NOT NULL,
      hint_index INTEGER NOT NULL, points_spent INTEGER NOT NULL,
      used_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS ad_views (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, ad_type TEXT NOT NULL,
      viewed_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS code_submissions (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, challenge_id TEXT NOT NULL,
      code TEXT NOT NULL, language TEXT NOT NULL, passed INTEGER DEFAULT 0,
      test_results TEXT, submitted_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS github_deployments (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, stage_id TEXT NOT NULL,
      repo_url TEXT, pages_url TEXT, deployed_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS forum_posts (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, username TEXT NOT NULL,
      stage_id TEXT, challenge_id TEXT, category TEXT NOT NULL DEFAULT 'general',
      title TEXT NOT NULL, body TEXT NOT NULL, votes INTEGER DEFAULT 0,
      is_solved INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS forum_replies (
      id TEXT PRIMARY KEY, post_id TEXT NOT NULL, user_id TEXT NOT NULL,
      username TEXT NOT NULL, body TEXT NOT NULL, votes INTEGER DEFAULT 0,
      is_answer INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS forum_votes (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL, target_id TEXT NOT NULL,
      target_type TEXT NOT NULL, value INTEGER NOT NULL,
      UNIQUE(user_id, target_id)
    )`,
  ];

  for (const sql of tables) _db.run(sql);

  const migrations = [
    `ALTER TABLE users ADD COLUMN is_admin INTEGER DEFAULT 0`,
    `ALTER TABLE users ADD COLUMN is_banned INTEGER DEFAULT 0`,
    `ALTER TABLE users ADD COLUMN ban_reason TEXT`,
    `ALTER TABLE users ADD COLUMN avatar_class TEXT DEFAULT 'warrior'`,
    `ALTER TABLE users ADD COLUMN selected_course TEXT DEFAULT 'python-fundamentals'`,
    `ALTER TABLE users ADD COLUMN preferred_lang TEXT DEFAULT 'python'`,
  ];
  for (const m of migrations) { try { _db.run(m); } catch {} }
}
