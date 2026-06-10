import jwt from 'jsonwebtoken';
import { getDb, dbGet } from '../db/schema.js';

export async function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'coc-secret-key');
    const db = await getDb();
    const user = dbGet(db, 'SELECT is_banned, ban_reason FROM users WHERE id = ?', [req.user.id]);
    if (user?.is_banned) {
      return res.status(403).json({ error: 'Account suspended', reason: user.ban_reason || 'Violation of terms' });
    }
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}
