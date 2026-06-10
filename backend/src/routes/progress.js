import express from 'express';
import { getDb, dbGet, dbAll, dbRun } from '../db/schema.js';
import { authMiddleware } from '../middleware/auth.js';
import { v4 as uuidv4 } from 'uuid';
import { CURRICULUM } from '../db/curriculum.js';

const router = express.Router();
router.use(authMiddleware);

router.get('/user', async (req, res) => {
  const db = await getDb();
  const user = dbGet(db, 'SELECT id, username, email, level, xp, learning_points, streak, subscription_status, trial_start, github_username, avatar_class, is_admin, selected_course, preferred_lang, created_at FROM users WHERE id = ?', [req.user.id]);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const progress = dbAll(db, 'SELECT * FROM user_progress WHERE user_id = ?', [req.user.id]);
  const sideQuests = dbAll(db, 'SELECT * FROM side_quest_progress WHERE user_id = ?', [req.user.id]);
  res.json({ user, progress, sideQuests });
});

router.get('/curriculum', async (req, res) => {
  const db = await getDb();
  const user = dbGet(db, 'SELECT level FROM users WHERE id = ?', [req.user.id]);
  const progress = dbAll(db, 'SELECT * FROM user_progress WHERE user_id = ?', [req.user.id]);
  const sqProgress = dbAll(db, 'SELECT * FROM side_quest_progress WHERE user_id = ?', [req.user.id]);

  const progressMap = Object.fromEntries(progress.map(p => [p.challenge_id, p]));
  const sqMap = Object.fromEntries(sqProgress.map(p => [p.quest_id, p]));

  const stages = CURRICULUM.stages.map(stage => ({
    ...stage,
    unlocked: user.level >= stage.requiredLevel,
    challenge: {
      ...stage.challenge,
      hints: stage.challenge.hints.map((h, i) => ({ index: i, cost: h.cost })),
      solution: undefined,
      progress: progressMap[stage.challenge.id] || null
    },
    sideQuests: stage.sideQuests.map(sq => ({
      ...sq,
      hints: sq.hints.map((h, i) => ({ index: i, cost: h.cost })),
      progress: sqMap[sq.id] || null
    }))
  }));

  res.json({ stages, userLevel: user.level });
});

router.post('/unlock-hint', async (req, res) => {
  const db = await getDb();
  const { challengeId, hintIndex, isQuest } = req.body;
  const user = dbGet(db, 'SELECT * FROM users WHERE id = ?', [req.user.id]);

  const curriculum = findChallenge(challengeId, isQuest);
  if (!curriculum) return res.status(404).json({ error: 'Challenge not found' });

  const hint = curriculum.hints[hintIndex];
  if (!hint) return res.status(404).json({ error: 'Hint not found' });
  if (user.learning_points < hint.cost) return res.status(400).json({ error: `Need ${hint.cost} LP, you have ${user.learning_points}` });

  dbRun(db, 'UPDATE users SET learning_points = learning_points - ? WHERE id = ?', [hint.cost, user.id]);
  dbRun(db, 'INSERT INTO hint_usage (id, user_id, challenge_id, hint_index, points_spent) VALUES (?, ?, ?, ?, ?)',
    [uuidv4(), user.id, challengeId, hintIndex, hint.cost]);

  res.json({ hint: hint.text, remaining_points: user.learning_points - hint.cost });
});

router.post('/record-ad', async (req, res) => {
  const db = await getDb();
  const { adType } = req.body;
  dbRun(db, 'INSERT INTO ad_views (id, user_id, ad_type) VALUES (?, ?, ?)', [uuidv4(), req.user.id, adType]);
  dbRun(db, 'UPDATE users SET xp = xp + 5 WHERE id = ?', [req.user.id]);
  res.json({ success: true, xp_gained: 5 });
});

router.post('/subscribe', async (req, res) => {
  const db = await getDb();
  dbRun(db, 'UPDATE users SET subscription_status = ? WHERE id = ?', ['premium', req.user.id]);
  res.json({ success: true, subscription_status: 'premium' });
});

router.post('/save-class', async (req, res) => {
  const db = await getDb();
  const { avatar_class } = req.body;
  const VALID = ['warrior', 'mage', 'archer'];
  if (!VALID.includes(avatar_class)) return res.status(400).json({ error: 'Invalid class' });
  dbRun(db, 'UPDATE users SET avatar_class = ? WHERE id = ?', [avatar_class, req.user.id]);
  res.json({ success: true, avatar_class });
});

router.post('/save-course', async (req, res) => {
  const db = await getDb();
  const { selected_course, preferred_lang } = req.body;
  const VALID_COURSES = [
    'python-fundamentals', 'javascript-fundamentals', 'typescript-fundamentals',
    'web-development', 'data-structures', 'algorithms'
  ];
  const VALID_LANGS = ['python', 'javascript', 'typescript'];
  if (selected_course && !VALID_COURSES.includes(selected_course))
    return res.status(400).json({ error: 'Invalid course' });
  if (preferred_lang && !VALID_LANGS.includes(preferred_lang))
    return res.status(400).json({ error: 'Invalid language' });
  const updates = [];
  const params = [];
  if (selected_course) { updates.push('selected_course = ?'); params.push(selected_course); }
  if (preferred_lang)  { updates.push('preferred_lang = ?');  params.push(preferred_lang); }
  if (!updates.length) return res.status(400).json({ error: 'Nothing to update' });
  params.push(req.user.id);
  dbRun(db, `UPDATE users SET ${updates.join(', ')} WHERE id = ?`, params);
  res.json({ success: true, selected_course, preferred_lang });
});

function findChallenge(id, isQuest) {
  for (const stage of CURRICULUM.stages) {
    if (!isQuest && stage.challenge.id === id) return stage.challenge;
    if (isQuest) {
      const sq = stage.sideQuests.find(s => s.id === id);
      if (sq) return sq;
    }
  }
  return null;
}

export default router;
