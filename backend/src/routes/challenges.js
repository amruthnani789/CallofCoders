import express from 'express';
import { getDb, dbGet, dbAll, dbRun } from '../db/schema.js';
import { authMiddleware } from '../middleware/auth.js';
import { runCode } from '../services/codeRunner.js';
import { deployToGithubPages } from '../services/github.js';
import { v4 as uuidv4 } from 'uuid';
import { CURRICULUM } from '../db/curriculum.js';

const router = express.Router();
router.use(authMiddleware);

router.post('/submit', async (req, res) => {
  const { challengeId, code, language, isQuest } = req.body;
  const db = await getDb();

  const challenge = findChallenge(challengeId, isQuest);
  if (!challenge) return res.status(404).json({ error: 'Challenge not found' });

  const submissionId = uuidv4();
  dbRun(db, `INSERT INTO code_submissions (id, user_id, challenge_id, code, language) VALUES (?, ?, ?, ?, ?)`,
    [submissionId, req.user.id, challengeId, code, language]);

  const { results, passed, total } = await runCode(code, language, challenge.testCases || []);
  const allPassed = passed === total && total > 0;

  dbRun(db, 'UPDATE code_submissions SET passed = ?, test_results = ? WHERE id = ?',
    [allPassed ? 1 : 0, JSON.stringify(results), submissionId]);

  const now = new Date().toISOString();

  if (allPassed) {
    if (isQuest) {
      const existing = dbGet(db, 'SELECT * FROM side_quest_progress WHERE user_id = ? AND quest_id = ?', [req.user.id, challengeId]);
      if (!existing) {
        dbRun(db, `INSERT INTO side_quest_progress (id, user_id, quest_id, status, code_submitted, completed_at) VALUES (?, ?, ?, 'completed', ?, ?)`,
          [uuidv4(), req.user.id, challengeId, code, now]);
      } else if (existing.status !== 'completed') {
        dbRun(db, `UPDATE side_quest_progress SET status = 'completed', code_submitted = ?, completed_at = ? WHERE user_id = ? AND quest_id = ?`,
          [code, now, req.user.id, challengeId]);
      }
      dbRun(db, 'UPDATE users SET learning_points = learning_points + ? WHERE id = ?', [challenge.points, req.user.id]);
      dbRun(db, 'UPDATE users SET xp = xp + ? WHERE id = ?', [Math.floor(challenge.points * 0.5), req.user.id]);
    } else {
      const existing = dbGet(db, 'SELECT * FROM user_progress WHERE user_id = ? AND challenge_id = ?', [req.user.id, challengeId]);
      if (!existing) {
        dbRun(db, `INSERT INTO user_progress (id, user_id, stage_id, challenge_id, status, code_submitted, completed_at) VALUES (?, ?, ?, ?, 'completed', ?, ?)`,
          [uuidv4(), req.user.id, getStageForChallenge(challengeId), challengeId, code, now]);
      } else if (existing.status !== 'completed') {
        dbRun(db, `UPDATE user_progress SET status = 'completed', code_submitted = ?, completed_at = ? WHERE user_id = ? AND challenge_id = ?`,
          [code, now, req.user.id, challengeId]);
      }
      const stage = findStageByChallenge(challengeId);
      dbRun(db, 'UPDATE users SET xp = xp + ?, learning_points = learning_points + ? WHERE id = ?',
        [stage?.xpReward || 100, challenge.points, req.user.id]);

      const user = dbGet(db, 'SELECT * FROM users WHERE id = ?', [req.user.id]);
      const newLevel = Math.floor(user.xp / 200) + 1;
      if (newLevel > user.level) {
        dbRun(db, 'UPDATE users SET level = ? WHERE id = ?', [newLevel, user.id]);
      }

      if (stage && stage.level >= 3) {
        deployToGithubPages(req.user.id, stage.id, code, stage.title).catch(console.error);
      }
    }
  } else {
    if (isQuest) {
      const ex = dbGet(db, 'SELECT * FROM side_quest_progress WHERE user_id = ? AND quest_id = ?', [req.user.id, challengeId]);
      if (ex) dbRun(db, 'UPDATE side_quest_progress SET attempts = attempts + 1 WHERE user_id = ? AND quest_id = ?', [req.user.id, challengeId]);
      else dbRun(db, `INSERT INTO side_quest_progress (id, user_id, quest_id, status, attempts) VALUES (?, ?, ?, 'in_progress', 1)`, [uuidv4(), req.user.id, challengeId]);
    } else {
      const ex = dbGet(db, 'SELECT * FROM user_progress WHERE user_id = ? AND challenge_id = ?', [req.user.id, challengeId]);
      if (ex) dbRun(db, 'UPDATE user_progress SET attempts = attempts + 1 WHERE user_id = ? AND challenge_id = ?', [req.user.id, challengeId]);
      else dbRun(db, `INSERT INTO user_progress (id, user_id, stage_id, challenge_id, status, attempts) VALUES (?, ?, ?, ?, 'in_progress', 1)`,
        [uuidv4(), req.user.id, getStageForChallenge(challengeId), challengeId]);
    }
  }

  const updatedUser = dbGet(db, 'SELECT level, xp, learning_points FROM users WHERE id = ?', [req.user.id]);
  res.json({ results, passed, total, allPassed, user: updatedUser });
});

router.get('/starter/:challengeId', async (req, res) => {
  const { challengeId } = req.params;
  const { lang, isQuest } = req.query;
  const challenge = findChallenge(challengeId, isQuest === 'true');
  if (!challenge) return res.status(404).json({ error: 'Not found' });
  res.json({ code: challenge.starterCode?.[lang] || `# Start coding...\n` });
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

function findStageByChallenge(challengeId) {
  return CURRICULUM.stages.find(s => s.challenge.id === challengeId);
}

function getStageForChallenge(challengeId) {
  const stage = findStageByChallenge(challengeId);
  return stage?.id || 'unknown';
}

export default router;
