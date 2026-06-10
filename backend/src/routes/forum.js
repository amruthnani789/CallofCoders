import express from 'express';
import { getDb, dbGet, dbAll, dbRun } from '../db/schema.js';
import { authMiddleware } from '../middleware/auth.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// ── Schema init (called lazily on first request) ──────────────────────────────
let schemaReady = false;
async function ensureSchema() {
  if (schemaReady) return;
  const db = await getDb();
  db.run(`
    CREATE TABLE IF NOT EXISTS forum_posts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      username TEXT NOT NULL,
      stage_id TEXT,
      challenge_id TEXT,
      category TEXT NOT NULL DEFAULT 'general',
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      votes INTEGER DEFAULT 0,
      is_solved INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS forum_replies (
      id TEXT PRIMARY KEY,
      post_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      username TEXT NOT NULL,
      body TEXT NOT NULL,
      votes INTEGER DEFAULT 0,
      is_answer INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (post_id) REFERENCES forum_posts(id)
    );
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS forum_votes (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      target_id TEXT NOT NULL,
      target_type TEXT NOT NULL,
      value INTEGER NOT NULL,
      UNIQUE(user_id, target_id)
    );
  `);
  const { persistDb } = await import('../db/schema.js');
  persistDb();
  schemaReady = true;
}

// ── Public: list posts ────────────────────────────────────────────────────────
router.get('/posts', async (req, res) => {
  await ensureSchema();
  const db = await getDb();
  const { category, stageId, search, limit = 20, offset = 0 } = req.query;

  let sql = `SELECT * FROM forum_posts WHERE 1=1`;
  const params = [];

  if (category && category !== 'all') { sql += ` AND category = ?`; params.push(category); }
  if (stageId) { sql += ` AND stage_id = ?`; params.push(stageId); }
  if (search) { sql += ` AND (title LIKE ? OR body LIKE ?)`; params.push(`%${search}%`, `%${search}%`); }

  sql += ` ORDER BY created_at DESC LIMIT ? OFFSET ?`;
  params.push(Number(limit), Number(offset));

  const posts = dbAll(db, sql, params);
  const total = dbGet(db, `SELECT COUNT(*) as n FROM forum_posts WHERE 1=1${category && category !== 'all' ? ' AND category=?' : ''}`, category && category !== 'all' ? [category] : []);
  res.json({ posts, total: total?.n || 0 });
});

// ── Public: get single post with replies ─────────────────────────────────────
router.get('/posts/:id', async (req, res) => {
  await ensureSchema();
  const db = await getDb();
  const post = dbGet(db, 'SELECT * FROM forum_posts WHERE id = ?', [req.params.id]);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  const replies = dbAll(db, 'SELECT * FROM forum_replies WHERE post_id = ? ORDER BY is_answer DESC, votes DESC, created_at ASC', [req.params.id]);
  res.json({ post, replies });
});

// ── Auth required for writes ──────────────────────────────────────────────────
router.use(authMiddleware);

// Create post
router.post('/posts', async (req, res) => {
  await ensureSchema();
  const db = await getDb();
  const { title, body, category = 'general', stageId, challengeId } = req.body;
  if (!title?.trim() || !body?.trim()) return res.status(400).json({ error: 'Title and body required' });
  if (title.length > 200) return res.status(400).json({ error: 'Title too long (max 200 chars)' });

  const user = dbGet(db, 'SELECT username FROM users WHERE id = ?', [req.user.id]);
  const id = uuidv4();
  dbRun(db, `INSERT INTO forum_posts (id, user_id, username, stage_id, challenge_id, category, title, body)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, req.user.id, user.username, stageId || null, challengeId || null, category, title.trim(), body.trim()]);

  const post = dbGet(db, 'SELECT * FROM forum_posts WHERE id = ?', [id]);
  res.status(201).json({ post });
});

// Reply to post
router.post('/posts/:id/replies', async (req, res) => {
  await ensureSchema();
  const db = await getDb();
  const { body } = req.body;
  if (!body?.trim()) return res.status(400).json({ error: 'Reply body required' });

  const post = dbGet(db, 'SELECT id FROM forum_posts WHERE id = ?', [req.params.id]);
  if (!post) return res.status(404).json({ error: 'Post not found' });

  const user = dbGet(db, 'SELECT username FROM users WHERE id = ?', [req.user.id]);
  const id = uuidv4();
  dbRun(db, `INSERT INTO forum_replies (id, post_id, user_id, username, body) VALUES (?, ?, ?, ?, ?)`,
    [id, req.params.id, req.user.id, user.username, body.trim()]);

  const reply = dbGet(db, 'SELECT * FROM forum_replies WHERE id = ?', [id]);
  res.status(201).json({ reply });
});

// Vote on post or reply
router.post('/vote', async (req, res) => {
  await ensureSchema();
  const db = await getDb();
  const { targetId, targetType, value } = req.body;
  if (!['post', 'reply'].includes(targetType)) return res.status(400).json({ error: 'Invalid targetType' });
  if (![1, -1].includes(Number(value))) return res.status(400).json({ error: 'Value must be 1 or -1' });

  const existing = dbGet(db, 'SELECT * FROM forum_votes WHERE user_id = ? AND target_id = ?', [req.user.id, targetId]);

  if (existing) {
    if (existing.value === Number(value)) {
      // Undo vote
      dbRun(db, 'DELETE FROM forum_votes WHERE user_id = ? AND target_id = ?', [req.user.id, targetId]);
      const delta = -Number(value);
      if (targetType === 'post') dbRun(db, 'UPDATE forum_posts SET votes = votes + ? WHERE id = ?', [delta, targetId]);
      else dbRun(db, 'UPDATE forum_replies SET votes = votes + ? WHERE id = ?', [delta, targetId]);
      return res.json({ votes: null, action: 'removed' });
    }
    // Change vote
    const delta = Number(value) - existing.value;
    dbRun(db, 'UPDATE forum_votes SET value = ? WHERE user_id = ? AND target_id = ?', [Number(value), req.user.id, targetId]);
    if (targetType === 'post') dbRun(db, 'UPDATE forum_posts SET votes = votes + ? WHERE id = ?', [delta, targetId]);
    else dbRun(db, 'UPDATE forum_replies SET votes = votes + ? WHERE id = ?', [delta, targetId]);
  } else {
    dbRun(db, 'INSERT INTO forum_votes (id, user_id, target_id, target_type, value) VALUES (?, ?, ?, ?, ?)',
      [uuidv4(), req.user.id, targetId, targetType, Number(value)]);
    if (targetType === 'post') dbRun(db, 'UPDATE forum_posts SET votes = votes + ? WHERE id = ?', [Number(value), targetId]);
    else dbRun(db, 'UPDATE forum_replies SET votes = votes + ? WHERE id = ?', [Number(value), targetId]);
  }

  res.json({ action: 'voted' });
});

// Mark reply as answer (post owner only)
router.post('/replies/:id/mark-answer', async (req, res) => {
  await ensureSchema();
  const db = await getDb();
  const reply = dbGet(db, 'SELECT * FROM forum_replies WHERE id = ?', [req.params.id]);
  if (!reply) return res.status(404).json({ error: 'Reply not found' });

  const post = dbGet(db, 'SELECT * FROM forum_posts WHERE id = ?', [reply.post_id]);
  if (post.user_id !== req.user.id) return res.status(403).json({ error: 'Only the post author can mark answers' });

  dbRun(db, 'UPDATE forum_replies SET is_answer = 0 WHERE post_id = ?', [reply.post_id]);
  dbRun(db, 'UPDATE forum_replies SET is_answer = 1 WHERE id = ?', [req.params.id]);
  dbRun(db, 'UPDATE forum_posts SET is_solved = 1 WHERE id = ?', [reply.post_id]);

  res.json({ success: true });
});

// Delete own post/reply
router.delete('/posts/:id', async (req, res) => {
  await ensureSchema();
  const db = await getDb();
  const post = dbGet(db, 'SELECT user_id FROM forum_posts WHERE id = ?', [req.params.id]);
  if (!post) return res.status(404).json({ error: 'Not found' });
  if (post.user_id !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  dbRun(db, 'DELETE FROM forum_replies WHERE post_id = ?', [req.params.id]);
  dbRun(db, 'DELETE FROM forum_posts WHERE id = ?', [req.params.id]);
  res.json({ success: true });
});

export default router;
