import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import os from 'os';
import { v4 as uuidv4 } from 'uuid';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Find tsx (TypeScript runner) in node_modules
function getTsxPath() {
  try {
    const local = path.join(__dirname, '../../node_modules/.bin/tsx');
    if (fs.existsSync(local + '.cmd')) return `"${local}.cmd"`;
    if (fs.existsSync(local))         return `"${local}"`;
    return 'npx tsx';
  } catch { return 'npx tsx'; }
}
const TSX = getTsxPath();

export async function runCode(code, language, testCases) {
  const results = [];
  for (const tc of testCases) {
    const result = await runSingle(code, language, tc.input, tc.expected);
    results.push(result);
  }
  const passed = results.filter(r => r.passed).length;
  return { results, passed, total: testCases.length };
}

export async function runSingle(code, language, input, expected) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'coc-'));
  const id = uuidv4().slice(0, 8);

  try {
    let cmd, file;

    if (language === 'python') {
      file = path.join(tmpDir, `${id}.py`);
      fs.writeFileSync(file, code);
      cmd = `echo "${escapeInput(input)}" | python "${file}"`;

    } else if (language === 'javascript') {
      file = path.join(tmpDir, `${id}.js`);
      fs.writeFileSync(file, code);
      cmd = `echo "${escapeInput(input)}" | node "${file}"`;

    } else if (language === 'typescript') {
      file = path.join(tmpDir, `${id}.ts`);
      // Write a minimal tsconfig so tsx doesn't warn
      fs.writeFileSync(path.join(tmpDir, 'tsconfig.json'), JSON.stringify({
        compilerOptions: { target: 'ES2020', module: 'ESNext', strict: false }
      }));
      fs.writeFileSync(file, code);
      cmd = `echo "${escapeInput(input)}" | ${TSX} "${file}"`;

    } else {
      return { passed: false, output: '', error: `Unsupported language: ${language}`, expected };
    }

    const output = execSync(cmd, { timeout: 8000, encoding: 'utf8', cwd: tmpDir }).trim();
    const passed = expected !== null
      ? normalizeOutput(output) === normalizeOutput(expected || '')
      : true;
    return { passed, output, expected, error: null };
  } catch (err) {
    const raw = err.stderr?.toString() || err.stdout?.toString() || err.message || '';
    // Clean up tsx's internal stack traces for cleaner student-facing errors
    const stderr = cleanError(raw, language);
    return { passed: false, output: '', error: stderr, expected };
  } finally {
    try { fs.rmSync(tmpDir, { recursive: true }); } catch {}
  }
}

function cleanError(raw, language) {
  if (!raw) return 'Runtime error';
  const lines = raw.split('\n');
  // Strip tsx internal frames
  const cleaned = lines.filter(l =>
    !l.includes('node_modules/tsx') &&
    !l.includes('node_modules/@esbuild') &&
    !l.includes('node:internal') &&
    !l.trim().startsWith('at ')
  );
  return (cleaned.join('\n') || raw).trim().slice(0, 800);
}

function escapeInput(input) {
  return (input || '').replace(/"/g, '\\"').replace(/\n/g, '\\n');
}

function normalizeOutput(str) {
  return str.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
}
