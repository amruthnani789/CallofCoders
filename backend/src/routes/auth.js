import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { getDb, dbGet, dbRun } from '../db/schema.js';

const router = express.Router();
const SECRET = process.env.JWT_SECRET || 'coc-secret-key';

router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) return res.status(400).json({ error: 'All fields required' });
  const db = await getDb();
  const exists = dbGet(db, 'SELECT id FROM users WHERE email = ? OR username = ?', [email, username]);
  if (exists) return res.status(409).json({ error: 'Email or username already taken' });

  const hash = await bcrypt.hash(password, 10);
  const id = uuidv4();
  dbRun(db, `INSERT INTO users (id, username, email, password_hash, subscription_status, trial_start)
    VALUES (?, ?, ?, ?, 'trial', ?)`, [id, username, email, hash, new Date().toISOString()]);

  const token = jwt.sign({ id, username }, SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id, username, email, level: 1, xp: 0, learning_points: 100 } });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const db = await getDb();
  const user = dbGet(db, 'SELECT * FROM users WHERE email = ?', [email]);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

  dbRun(db, 'UPDATE users SET last_active = ? WHERE id = ?', [new Date().toISOString(), user.id]);

  const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '7d' });
  res.json({
    token,
    user: {
      id: user.id, username: user.username, email: user.email,
      level: user.level, xp: user.xp, learning_points: user.learning_points,
      streak: user.streak, subscription_status: user.subscription_status,
      trial_start: user.trial_start, github_username: user.github_username,
      is_admin: !!user.is_admin, avatar_class: user.avatar_class || 'warrior',
      selected_course: user.selected_course || 'python-fundamentals',
      preferred_lang: user.preferred_lang || 'python'
    }
  });
});

router.post('/github-token', async (req, res) => {
  const { userId, github_token, github_username } = req.body;
  const db = await getDb();
  dbRun(db, 'UPDATE users SET github_token = ?, github_username = ? WHERE id = ?',
    [github_token, github_username, userId]);
  res.json({ success: true });
});

export default router;
