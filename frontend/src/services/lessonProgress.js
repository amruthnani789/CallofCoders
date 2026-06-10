const KEY = 'coc_lessons';

function load() {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}'); }
  catch { return {}; }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function isLessonDone(stageId, lessonIdx) {
  return !!(load()[stageId]?.[String(lessonIdx)]);
}

export function markLessonDone(stageId, lessonIdx) {
  const data = load();
  if (!data[stageId]) data[stageId] = {};
  data[stageId][String(lessonIdx)] = true;
  save(data);
}

export function getLessonsDone(stageId) {
  return load()[stageId] || {};
}

export function areAllLessonsDone(stageId, totalLessons) {
  if (totalLessons === 0) return true;
  const done = getLessonsDone(stageId);
  return Array.from({ length: totalLessons }, (_, i) => String(i)).every(i => done[i]);
}

export function countLessonsDone(stageId) {
  return Object.values(getLessonsDone(stageId)).filter(Boolean).length;
}
