import express from 'express';
import { getDb, dbGet, dbAll, dbRun } from '../db/schema.js';
import { adminAuth } from '../middleware/adminAuth.js';

const router = express.Router();
router.use(adminAuth);

// ── DASHBOARD STATS ──────────────────────────────────────────────────────────
router.get('/stats', async (req, res) => {
  const db = await getDb();
  const totalUsers   = dbGet(db, 'SELECT COUNT(*) as n FROM users')?.n || 0;
  const premiumUsers = dbGet(db, "SELECT COUNT(*) as n FROM users WHERE subscription_status = 'premium'")?.n || 0;
  const trialUsers   = dbGet(db, "SELECT COUNT(*) as n FROM users WHERE subscription_status = 'trial'")?.n || 0;
  const bannedUsers  = dbGet(db, 'SELECT COUNT(*) as n FROM users WHERE is_banned = 1')?.n || 0;
  const totalPosts   = dbGet(db, 'SELECT COUNT(*) as n FROM forum_posts')?.n || 0;
  const totalReplies = dbGet(db, 'SELECT COUNT(*) as n FROM forum_replies')?.n || 0;
  const totalSubmissions = dbGet(db, 'SELECT COUNT(*) as n FROM code_submissions')?.n || 0;
  const passedSubmissions = dbGet(db, 'SELECT COUNT(*) as n FROM code_submissions WHERE passed = 1')?.n || 0;
  const adViews      = dbGet(db, 'SELECT COUNT(*) as n FROM ad_views')?.n || 0;
  const activeToday  = dbGet(db, "SELECT COUNT(*) as n FROM users WHERE last_active >= date('now','-1 day')")?.n || 0;

  // Top active users by XP
  const topUsers = dbAll(db, `SELECT id, username, level, xp, subscription_status, learning_points
    FROM users ORDER BY xp DESC LIMIT 5`);

  // Recent signups
  const recentUsers = dbAll(db, `SELECT id, username, email, subscription_status, created_at
    FROM users ORDER BY created_at DESC LIMIT 5`);

  res.json({
    totalUsers, premiumUsers, trialUsers, bannedUsers,
    totalPosts, totalReplies, totalSubmissions, passedSubmissions,
    adViews, activeToday, topUsers, recentUsers
  });
});

// ── USERS ────────────────────────────────────────────────────────────────────
router.get('/users', async (req, res) => {
  const db = await getDb();
  const { search, subscription, page = 1 } = req.query;
  const limit = 20;
  const offset = (Number(page) - 1) * limit;

  let sql = `SELECT id, username, email, level, xp, learning_points,
    subscription_status, is_admin, is_banned, ban_reason, avatar_class, created_at, last_active
    FROM users WHERE 1=1`;
  const params = [];

  if (search) {
    sql += ` AND (username LIKE ? OR email LIKE ?)`;
    params.push(`%${search}%`, `%${search}%`);
  }
  if (subscription && subscription !== 'all') {
    sql += ` AND subscription_status = ?`;
    params.push(subscription);
  }

  const total = dbGet(db, `SELECT COUNT(*) as n FROM users WHERE 1=1${search ? ' AND (username LIKE ? OR email LIKE ?)' : ''}${subscription && subscription !== 'all' ? ' AND subscription_status = ?' : ''}`, params)?.n || 0;

  sql += ` ORDER BY created_at DESC LIMIT ? OFFSET ?`;
  params.push(limit, offset);

  const users = dbAll(db, sql, params);
  res.json({ users, total, page: Number(page), pages: Math.ceil(total / limit) });
});

router.get('/users/:id', async (req, res) => {
  const db = await getDb();
  const user = dbGet(db, `SELECT id, username, email, level, xp, learning_points,
    subscription_status, is_admin, is_banned, ban_reason, avatar_class, created_at, last_active, streak
    FROM users WHERE id = ?`, [req.params.id]);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const progress  = dbAll(db, "SELECT * FROM user_progress WHERE user_id = ? AND status = 'completed'", [req.params.id]);
  const quests    = dbAll(db, "SELECT * FROM side_quest_progress WHERE user_id = ? AND status = 'completed'", [req.params.id]);
  const subs      = dbAll(db, 'SELECT id, challenge_id, language, passed, submitted_at FROM code_submissions WHERE user_id = ? ORDER BY submitted_at DESC LIMIT 20', [req.params.id]);
  res.json({ user, progress, quests, recentSubmissions: subs });
});

router.patch('/users/:id', async (req, res) => {
  const db = await getDb();
  const { subscription_status, learning_points, level, xp, is_admin, avatar_class } = req.body;

  const allowed = { subscription_status, learning_points, level, xp, is_admin, avatar_class };
  const sets = Object.entries(allowed).filter(([, v]) => v !== undefined);
  if (!sets.length) return res.status(400).json({ error: 'No fields to update' });

  const sql = `UPDATE users SET ${sets.map(([k]) => `${k} = ?`).join(', ')} WHERE id = ?`;
  dbRun(db, sql, [...sets.map(([, v]) => v), req.params.id]);
  res.json({ success: true });
});

router.post('/users/:id/ban', async (req, res) => {
  const db = await getDb();
  const { reason = 'Admin action' } = req.body;
  dbRun(db, 'UPDATE users SET is_banned = 1, ban_reason = ? WHERE id = ?', [reason, req.params.id]);
  res.json({ success: true });
});

router.post('/users/:id/unban', async (req, res) => {
  const db = await getDb();
  dbRun(db, 'UPDATE users SET is_banned = 0, ban_reason = NULL WHERE id = ?', [req.params.id]);
  res.json({ success: true });
});

router.delete('/users/:id', async (req, res) => {
  const db = await getDb();
  const target = dbGet(db, 'SELECT is_admin FROM users WHERE id = ?', [req.params.id]);
  if (target?.is_admin) return res.status(403).json({ error: 'Cannot delete another admin' });
  dbRun(db, 'DELETE FROM user_progress WHERE user_id = ?', [req.params.id]);
  dbRun(db, 'DELETE FROM side_quest_progress WHERE user_id = ?', [req.params.id]);
  dbRun(db, 'DELETE FROM code_submissions WHERE user_id = ?', [req.params.id]);
  dbRun(db, 'DELETE FROM users WHERE id = ?', [req.params.id]);
  res.json({ success: true });
});

// ── FORUM ────────────────────────────────────────────────────────────────────
router.get('/forum/posts', async (req, res) => {
  const db = await getDb();
  const { page = 1, search } = req.query;
  const limit = 20;
  const offset = (Number(page) - 1) * limit;

  let sql = 'SELECT * FROM forum_posts WHERE 1=1';
  const params = [];
  if (search) { sql += ' AND (title LIKE ? OR body LIKE ?)'; params.push(`%${search}%`, `%${search}%`); }
  const total = dbGet(db, `SELECT COUNT(*) as n FROM forum_posts WHERE 1=1${search ? ' AND (title LIKE ? OR body LIKE ?)' : ''}`, search ? [`%${search}%`, `%${search}%`] : [])?.n || 0;
  sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const posts = dbAll(db, sql, params);
  res.json({ posts, total, page: Number(page), pages: Math.ceil(total / limit) });
});

router.delete('/forum/posts/:id', async (req, res) => {
  const db = await getDb();
  dbRun(db, 'DELETE FROM forum_replies WHERE post_id = ?', [req.params.id]);
  dbRun(db, 'DELETE FROM forum_posts WHERE id = ?', [req.params.id]);
  res.json({ success: true });
});

router.delete('/forum/replies/:id', async (req, res) => {
  const db = await getDb();
  dbRun(db, 'DELETE FROM forum_replies WHERE id = ?', [req.params.id]);
  res.json({ success: true });
});

router.get('/forum/replies', async (req, res) => {
  const db = await getDb();
  const { postId } = req.query;
  const replies = postId
    ? dbAll(db, 'SELECT * FROM forum_replies WHERE post_id = ? ORDER BY created_at ASC', [postId])
    : dbAll(db, 'SELECT * FROM forum_replies ORDER BY created_at DESC LIMIT 50', []);
  res.json({ replies });
});

// ── ANNOUNCEMENTS (simple broadcast) ────────────────────────────────────────
let announcements = [];

router.get('/announcements', (req, res) => res.json({ announcements }));

router.post('/announcements', (req, res) => {
  const { message, type = 'info' } = req.body;
  if (!message) return res.status(400).json({ error: 'Message required' });
  const ann = { id: Date.now().toString(), message, type, created_at: new Date().toISOString() };
  announcements.unshift(ann);
  announcements = announcements.slice(0, 10);
  res.json({ announcement: ann });
});

router.delete('/announcements/:id', (req, res) => {
  announcements = announcements.filter(a => a.id !== req.params.id);
  res.json({ success: true });
});

export default router;
