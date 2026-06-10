import { Octokit } from 'octokit';
import { getDb, dbGet, dbRun } from '../db/schema.js';
import { v4 as uuidv4 } from 'uuid';

export async function deployToGithubPages(userId, stageId, userCode, stageTitle) {
  const db = await getDb();
  const user = dbGet(db, 'SELECT * FROM users WHERE id = ?', [userId]);
  if (!user?.github_token) return { success: false, error: 'No GitHub token configured' };

  const octokit = new Octokit({ auth: user.github_token });
  const repoName = `callofcoders-${stageId}`;

  try {
    try {
      await octokit.rest.repos.createForAuthenticatedUser({
        name: repoName,
        description: `Call of Coders — ${stageTitle} solutions`,
        auto_init: true,
      });
    } catch (e) {
      if (!e.message.includes('already exists')) throw e;
    }

    const html = buildProgressPage(user, stageTitle, userCode);
    const content = Buffer.from(html).toString('base64');

    let sha;
    try {
      const { data } = await octokit.rest.repos.getContent({
        owner: user.github_username, repo: repoName, path: 'index.html'
      });
      sha = data.sha;
    } catch {}

    await octokit.rest.repos.createOrUpdateFileContents({
      owner: user.github_username, repo: repoName,
      path: 'index.html', message: `Update: ${stageTitle} solution`,
      content, ...(sha ? { sha } : {})
    });

    try {
      await octokit.rest.repos.createPagesSite({
        owner: user.github_username, repo: repoName,
        source: { branch: 'main', path: '/' }
      });
    } catch {}

    const pagesUrl = `https://${user.github_username}.github.io/${repoName}`;
    dbRun(db, `INSERT OR REPLACE INTO github_deployments (id, user_id, stage_id, repo_url, pages_url)
      VALUES (?, ?, ?, ?, ?)`,
      [uuidv4(), userId, stageId, `https://github.com/${user.github_username}/${repoName}`, pagesUrl]);

    return { success: true, pagesUrl, repoUrl: `https://github.com/${user.github_username}/${repoName}` };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

function buildProgressPage(user, stageTitle, code) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${user.username} — Call of Coders Portfolio</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Courier New', monospace; background: #0a0f1e; color: #e0e7ff; min-height: 100vh; padding: 2rem; }
  .header { border-bottom: 2px solid #4f46e5; padding-bottom: 1rem; margin-bottom: 2rem; }
  h1 { color: #818cf8; font-size: 2rem; }
  .badge { background: #4f46e5; color: white; padding: .25rem .75rem; border-radius: 9999px; font-size: .75rem; display: inline-block; margin-top: .5rem; }
  .stage-card { background: #1e2a3a; border: 1px solid #334155; border-radius: .75rem; padding: 1.5rem; margin-bottom: 1.5rem; }
  h2 { color: #a5b4fc; margin-bottom: 1rem; }
  pre { background: #0f172a; padding: 1rem; border-radius: .5rem; overflow-x: auto; font-size: .85rem; color: #a3e635; border-left: 3px solid #4f46e5; white-space: pre-wrap; }
  .meta { color: #64748b; font-size: .8rem; margin-top: 1rem; }
  .footer { margin-top: 3rem; text-align: center; color: #475569; font-size: .8rem; }
</style>
</head>
<body>
<div class="header">
  <h1>&#x1F3AE; ${user.username}'s Code Portfolio</h1>
  <span class="badge">Level ${user.level} Coder &bull; ${user.xp} XP</span>
</div>
<div class="stage-card">
  <h2>&#x2705; ${stageTitle}</h2>
  <pre>${escapeHtml(code)}</pre>
  <p class="meta">Completed via Call of Coders &bull; ${new Date().toLocaleDateString()}</p>
</div>
<div class="footer">Built with &hearts; on Call of Coders &mdash; The Coding Battleground</div>
</body>
</html>`;
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
