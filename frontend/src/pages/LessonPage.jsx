import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import api from '../services/api';
import { markLessonDone, isLessonDone } from '../services/lessonProgress';
import ConceptVisualizer from '../components/game/visualizers/ConceptVisualizer';
import {
  ArrowLeft, ArrowRight, Play, BookOpen, Terminal,
  CheckCircle, Lightbulb, Cpu, BarChart2, Code2
} from 'lucide-react';
import toast from 'react-hot-toast';

// Detect language from lesson id suffix or exampleCode content
function detectLang(lesson, mode) {
  if (!lesson) return 'python';
  const code = mode === 'example' ? lesson.exampleCode : lesson.tryItStarter;
  if (!code) return 'python';
  // Multi-language lessons use JS or TS
  if (lesson.id?.endsWith('-6') || lesson.title?.toLowerCase().includes('typescript')) return 'typescript';
  if (lesson.title?.toLowerCase().includes('js &') || lesson.title?.toLowerCase().includes('js loop') ||
      lesson.title?.toLowerCase().includes('js array') || code.trim().startsWith('//')) return 'javascript';
  return 'python';
}

const LANG_LABELS = { python: 'Python 🐍', javascript: 'JS ⚡', typescript: 'TS 🔷' };
const LANG_MONACO  = { python: 'python', javascript: 'javascript', typescript: 'typescript' };

export default function LessonPage() {
  const { stageId, lessonIdx } = useParams();
  const idx = Number(lessonIdx);
  const navigate = useNavigate();

  const [stage, setStage] = useState(null);
  const [lesson, setLesson] = useState(null);
  const [code, setCode] = useState('');
  const [lang, setLang] = useState('python');
  const [mode, setMode] = useState('example');
  const [output, setOutput] = useState('');
  const [outputErr, setOutputErr] = useState('');
  const [running, setRunning] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [tab, setTab] = useState('lesson');      // mobile: 'lesson' | 'viz' | 'code'
  const [showViz, setShowViz] = useState(true);

  useEffect(() => {
    api.get('/progress/curriculum').then(r => {
      const s = r.data.stages.find(s => s.id === stageId);
      if (!s) return navigate('/dashboard');
      const l = s.lessons?.[idx];
      if (!l) return navigate(`/stage/${stageId}`);
      setStage(s);
      setLesson(l);
      const detectedLang = detectLang(l, 'example');
      setLang(detectedLang);
      setCode(l.exampleCode);
      setMode('example');
      setOutput('');
      setOutputErr('');
      setIsDone(isLessonDone(stageId, idx));
    });
  }, [stageId, idx]);

  const handleRun = useCallback(async () => {
    if (!code.trim()) return;
    setRunning(true);
    setOutput('');
    setOutputErr('');
    try {
      const input = mode === 'example' ? (lesson.exampleInput || '') : (lesson.tryItInput || '');
      const { data } = await api.post('/run', { code, language: lang, input });
      setOutput(data.output || '(no output)');
      setOutputErr(data.error || '');
      if (mode === 'tryit' && !isDone) {
        markLessonDone(stageId, idx);
        setIsDone(true);
        toast.success('Lesson complete! +XP');
      }
    } catch (err) {
      setOutputErr(err.response?.data?.error || 'Execution failed');
    } finally {
      setRunning(false);
    }
  }, [code, lang, mode, lesson, stageId, idx, isDone]);

  const handleMarkDone = () => {
    markLessonDone(stageId, idx);
    setIsDone(true);
    toast.success('Lesson marked complete!');
  };

  const totalLessons = stage?.lessons?.length || 0;
  const isLast  = idx === totalLessons - 1;
  const isFirst = idx === 0;

  const goNext = () => isLast ? navigate(`/stage/${stageId}`) : navigate(`/stage/${stageId}/lesson/${idx + 1}`);
  const goPrev = () => { if (!isFirst) navigate(`/stage/${stageId}/lesson/${idx - 1}`); };

  const loadExample = () => {
    const l = detectLang(lesson, 'example');
    setCode(lesson.exampleCode);
    setMode('example');
    setLang(l);
    setOutput(''); setOutputErr('');
  };

  const loadTryIt = () => {
    const l = detectLang(lesson, 'tryit');
    setCode(lesson.tryItStarter);
    setMode('tryit');
    setLang(l);
    setOutput(''); setOutputErr('');
  };

  if (!lesson || !stage) return (
    <div className="min-h-screen flex items-center justify-center text-indigo-400 animate-pulse">Loading lesson...</div>
  );

  const MOBILE_TABS = [
    { id: 'lesson', icon: BookOpen,  label: 'Lesson' },
    { id: 'viz',    icon: BarChart2, label: 'Visual' },
    { id: 'code',   icon: Code2,     label: 'Code' },
  ];

  return (
    <div className="h-[calc(100vh-56px)] flex flex-col lg:flex-row overflow-hidden">
      {/* ── Mobile tab bar ───────────────────────────────────── */}
      <div className="lg:hidden flex border-b border-navy-500 bg-navy-900 flex-shrink-0">
        {MOBILE_TABS.map(({ id, icon: Icon, label }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors ${tab === id
              ? 'text-indigo-400 border-b-2 border-indigo-500 bg-navy-800'
              : 'text-gray-500 hover:text-gray-300'}`}>
            <Icon className="w-3.5 h-3.5" />{label}
          </button>
        ))}
      </div>

      {/* ── LEFT: Lesson content ─────────────────────────────── */}
      <div className={`lg:w-[44%] flex flex-col border-r border-navy-500 overflow-hidden ${tab !== 'lesson' && tab !== 'viz' ? 'hidden lg:flex' : tab === 'viz' ? 'hidden lg:flex' : 'flex'}`}>
        {/* Progress breadcrumb */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-navy-600 bg-navy-800/60 flex-shrink-0">
          <button onClick={() => navigate(`/stage/${stageId}`)}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> {stage.title}
          </button>
          <div className="flex items-center gap-1">
            {stage.lessons.map((_, i) => (
              <button key={i} onClick={() => navigate(`/stage/${stageId}/lesson/${i}`)}
                className={`transition-all rounded-full ${i === idx
                  ? 'w-4 h-2 bg-indigo-400'
                  : isLessonDone(stageId, i) ? 'w-2 h-2 bg-green-500' : 'w-2 h-2 bg-navy-500 hover:bg-navy-400'}`} />
            ))}
          </div>
          <span className="text-xs text-gray-500">{idx + 1}/{totalLessons}</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Title */}
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="font-game text-xs text-cyan-400" style={{ fontSize: '8px' }}>LESSON {String(idx + 1).padStart(2, '0')}</span>
              <span className="text-xs bg-indigo-900/50 text-indigo-300 border border-indigo-800 px-2 py-0.5 rounded-full">
                {lesson.conceptTag}
              </span>
              {isDone && (
                <span className="flex items-center gap-1 text-xs text-green-400 bg-green-900/30 border border-green-800 px-2 py-0.5 rounded-full">
                  <CheckCircle className="w-3 h-3" /> Done
                </span>
              )}
            </div>
            <h1 className="text-xl font-bold text-white leading-tight">{lesson.title}</h1>
          </div>

          {/* Concept explanation */}
          <div className="bg-navy-800 border border-navy-500 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2 text-xs text-cyan-400 font-semibold uppercase tracking-wider">
              <Cpu className="w-3.5 h-3.5" /> Concept
            </div>
            <p className="text-sm text-gray-200 leading-relaxed">{lesson.explanation}</p>
          </div>

          {/* Example code */}
          <div className="rounded-xl border border-indigo-900/70 overflow-hidden">
            <div className="flex items-center justify-between px-3 py-2 bg-indigo-950/60">
              <span className="text-xs text-indigo-300 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Example Code
              </span>
              <button onClick={loadExample} className="text-xs text-indigo-400 hover:text-indigo-300 bg-indigo-900/50 hover:bg-indigo-900 px-2.5 py-1 rounded-lg transition-colors border border-indigo-800">
                Load →
              </button>
            </div>
            <pre className="p-3 bg-navy-900 text-xs text-green-300 font-mono overflow-x-auto leading-relaxed whitespace-pre-wrap max-h-52 overflow-y-auto">
              {lesson.exampleCode}
            </pre>
            {lesson.exampleInput && (
              <div className="px-3 py-2 bg-navy-800 border-t border-navy-600 text-xs text-gray-400">
                Input: <span className="text-yellow-300 font-mono">{lesson.exampleInput.replace(/\n/g, ' ↵ ')}</span>
              </div>
            )}
          </div>

          {/* Try It */}
          <div className="rounded-xl border border-yellow-900/60 overflow-hidden">
            <div className="flex items-center justify-between px-3 py-2 bg-yellow-950/40">
              <span className="text-xs text-yellow-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5" /> Try It
              </span>
              <button onClick={loadTryIt} className="text-xs text-yellow-400 hover:text-yellow-300 bg-yellow-900/30 hover:bg-yellow-900/50 px-2.5 py-1 rounded-lg transition-colors border border-yellow-800/60">
                Load →
              </button>
            </div>
            <div className="px-3 py-3 bg-navy-800/60">
              <p className="text-sm text-gray-200 leading-relaxed">{lesson.tryItPrompt}</p>
              {lesson.tryItInput && (
                <p className="mt-1.5 text-xs text-gray-400">
                  Input: <span className="text-yellow-300 font-mono">{lesson.tryItInput.replace(/\n/g, ' ↵ ')}</span>
                </p>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-3 pt-1">
            <button onClick={goPrev} disabled={isFirst}
              className="flex items-center gap-1.5 btn-ghost py-2 px-4 text-sm disabled:opacity-30">
              <ArrowLeft className="w-4 h-4" /> Prev
            </button>
            {!isDone && (
              <button onClick={handleMarkDone}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-navy-700 hover:bg-navy-600 text-gray-300 rounded-xl border border-navy-500 text-sm transition-colors">
                <CheckCircle className="w-4 h-4" /> Mark Done
              </button>
            )}
            <button onClick={goNext}
              className={`flex items-center gap-1.5 py-2 px-4 rounded-xl text-sm font-medium transition-all ${isDone
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-500'
                : 'bg-navy-700 hover:bg-navy-600 text-gray-300 border border-navy-500'}`}>
              {isLast ? 'Finish' : 'Next'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── MIDDLE: Visualizer (desktop only, or mobile viz tab) ─ */}
      <div className={`lg:w-[30%] border-r border-navy-500 flex-col overflow-hidden bg-navy-900/50
        ${tab === 'viz' ? 'flex' : 'hidden lg:flex'}`}>
        <div className="flex items-center gap-2 px-3 py-2 border-b border-navy-700 flex-shrink-0">
          <BarChart2 className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">Visualizer</span>
          <button onClick={() => setShowViz(v => !v)}
            className="ml-auto text-xs text-gray-500 hover:text-gray-300">{showViz ? 'hide' : 'show'}</button>
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          {showViz
            ? <ConceptVisualizer lessonId={lesson.id} />
            : <p className="text-xs text-gray-600 text-center mt-4">Visualizer hidden</p>
          }
        </div>
      </div>

      {/* ── RIGHT: Editor + Output ──────────────────────────── */}
      <div className={`flex-1 flex flex-col overflow-hidden ${tab === 'lesson' || tab === 'viz' ? 'hidden lg:flex' : 'flex'}`}>
        {/* Toolbar */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-navy-500 bg-navy-800 flex-shrink-0 gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button onClick={loadExample}
              className={`text-xs px-2.5 py-1.5 rounded-lg transition-colors ${mode === 'example'
                ? 'bg-indigo-600 text-white border border-indigo-500'
                : 'text-gray-400 hover:text-white hover:bg-navy-700 border border-transparent'}`}>
              Example
            </button>
            <button onClick={loadTryIt}
              className={`text-xs px-2.5 py-1.5 rounded-lg transition-colors ${mode === 'tryit'
                ? 'bg-yellow-600 text-black border border-yellow-500'
                : 'text-gray-400 hover:text-white hover:bg-navy-700 border border-transparent'}`}>
              Try It
            </button>
            {/* Language selector for multi-lang lessons */}
            <select value={lang} onChange={e => setLang(e.target.value)}
              className="text-xs bg-navy-700 border border-navy-500 rounded-lg px-2 py-1.5 text-gray-300 focus:outline-none focus:border-indigo-500">
              <option value="python">Python 🐍</option>
              <option value="javascript">JS ⚡</option>
              <option value="typescript">TS 🔷</option>
            </select>
          </div>
          <button onClick={handleRun} disabled={running}
            className="flex items-center gap-1.5 bg-green-700 hover:bg-green-600 disabled:opacity-50 text-white px-4 py-1.5 rounded-xl text-xs font-medium transition-colors border border-green-600">
            <Play className="w-3.5 h-3.5" />
            {running ? 'Running...' : 'Run'}
          </button>
        </div>

        {/* Monaco */}
        <div className="flex-1 overflow-hidden min-h-0">
          <Editor
            height="100%"
            language={LANG_MONACO[lang]}
            value={code}
            onChange={v => setCode(v || '')}
            theme="vs-dark"
            options={{
              fontSize: 13,
              minimap: { enabled: false },
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
              padding: { top: 10 },
              tabSize: lang === 'python' ? 4 : 2,
            }}
          />
        </div>

        {/* Output */}
        <div className="border-t border-navy-500 bg-navy-900 flex-shrink-0" style={{ minHeight: 100, maxHeight: 200 }}>
          <div className="flex items-center gap-2 px-3 py-1.5 border-b border-navy-700">
            <Terminal className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs text-gray-400 font-medium">Output</span>
            <span className="text-xs text-gray-600">{lang}</span>
            {(output || outputErr) && (
              <button onClick={() => { setOutput(''); setOutputErr(''); }}
                className="ml-auto text-xs text-gray-600 hover:text-gray-400">clear</button>
            )}
          </div>
          <div className="p-3 overflow-y-auto font-mono text-xs" style={{ maxHeight: 155 }}>
            {!output && !outputErr
              ? <span className="text-gray-600">Press Run to see output...</span>
              : outputErr
                ? <pre className="text-red-400 whitespace-pre-wrap">{outputErr}</pre>
                : <pre className="text-green-300 whitespace-pre-wrap">{output}</pre>
            }
          </div>
        </div>
      </div>
    </div>
  );
}
