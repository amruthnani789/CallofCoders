import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
import 'dotenv/config';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
fs.mkdirSync(path.join(__dirname, '../data'), { recursive: true });

import authRoutes from './routes/auth.js';
import progressRoutes from './routes/progress.js';
import challengeRoutes from './routes/challenges.js';
import runRoute from './routes/run.js';
import forumRoutes from './routes/forum.js';
import adminRoutes from './routes/admin.js';
import { getDb } from './db/schema.js';

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '50kb' }));

app.use('/api/auth', authRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/challenges', challengeRoutes);
app.use('/api/run', runRoute);
app.use('/api/forum', forumRoutes);
app.use('/api/admin', adminRoutes);
app.get('/api/health', (_, res) => res.json({ status: 'online', game: 'Call of Coders' }));

const PORT = process.env.PORT || 3001;

// Initialize DB before starting server
getDb().then(() => {
  app.listen(PORT, () => console.log(`\n🎮 Call of Coders API running on http://localhost:${PORT}\n`));
}).catch(err => {
  console.error('Failed to init DB:', err);
  process.exit(1);
});
