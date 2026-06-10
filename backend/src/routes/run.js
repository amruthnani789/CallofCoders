import express from 'express';
import { runSingle } from '../services/codeRunner.js';

const router = express.Router();

// Simple in-memory rate limit: 1 run per IP per 500ms
const lastCall = new Map();

router.post('/', async (req, res) => {
  const ip = req.ip;
  const now = Date.now();
  if (lastCall.get(ip) && now - lastCall.get(ip) < 500) {
    return res.status(429).json({ error: 'Slow down — one run at a time' });
  }
  lastCall.set(ip, now);

  const { code, language = 'python', input = '' } = req.body;
  if (!code) return res.status(400).json({ error: 'No code provided' });
  if (!['python', 'javascript', 'typescript'].includes(language)) {
    return res.status(400).json({ error: 'Unsupported language' });
  }

  try {
    const result = await runSingle(code, language, input, null);
    res.json({ output: result.output || '', error: result.error || null });
  } catch (err) {
    res.status(500).json({ error: 'Execution failed', detail: err.message });
  }
});

export default router;
