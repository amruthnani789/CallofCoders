import jwt from 'jsonwebtoken';
import { getDb, dbGet } from '../db/schema.js';

const SECRET = process.env.JWT_SECRET || 'coc-secret-key';

export async function adminAuth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(token, SECRET);
    const db = await getDb();
    const user = dbGet(db, 'SELECT is_admin FROM users WHERE id = ?', [req.user.id]);
    if (!user?.is_admin) return res.status(403).json({ error: 'Admin access required' });
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}
