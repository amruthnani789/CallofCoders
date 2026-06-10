import React, { lazy, Suspense } from 'react';

// Central registry mapping lesson IDs → visualizer components
const VariableBox   = lazy(() => import('./VariableBox'));
const LoopTrace     = lazy(() => import('./LoopTrace'));
const CollectionViz = lazy(() => import('./CollectionViz'));
const CallStack     = lazy(() => import('./CallStack'));
const OOPDiagram    = lazy(() => import('./OOPDiagram'));

// Lightweight inline visualizers (no separate file needed)
function IfElseViz() {
  const [score, setScore] = React.useState(73);
  const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F';
  const status = score >= 60 ? 'PASS' : 'FAIL';
  const branchColor = { A: 'green', B: 'blue', C: 'yellow', D: 'orange', F: 'red' }[grade];
  const colorMap = { green: 'border-green-500 bg-green-900/20 text-green-300', blue: 'border-blue-500 bg-blue-900/20 text-blue-300', yellow: 'border-yellow-500 bg-yellow-900/20 text-yellow-300', orange: 'border-orange-500 bg-orange-900/20 text-orange-300', red: 'border-red-500 bg-red-900/20 text-red-300' };
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <label className="text-xs text-gray-400">Score:</label>
        <input type="range" min={0} max={100} value={score} onChange={e => setScore(Number(e.target.value))} className="flex-1" />
        <span className="text-white font-mono text-sm w-8">{score}</span>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {[['≥90','A','green'],['≥80','B','blue'],['≥70','C','yellow'],['≥60','D','orange'],['<60','F','red']].map(([cond, g, col]) => (
          <div key={g} className={`rounded-xl border-2 p-2 text-center text-xs transition-all duration-300 ${grade === g ? colorMap[col] + ' scale-110' : 'border-navy-600 bg-navy-800 text-gray-500'}`}>
            <div className="font-bold text-base">{g}</div>
            <div className="opacity-70">{cond}</div>
          </div>
        ))}
      </div>
      <div className={`rounded-xl border px-4 py-2 text-center text-sm font-bold ${status === 'PASS' ? 'border-green-600 bg-green-900/20 text-green-300' : 'border-red-600 bg-red-900/20 text-red-300'}`}>
        {status} — Grade {grade}
      </div>
    </div>
  );
}

function ExceptionViz() {
  const [input, setInput] = React.useState('10');
  const [divisor, setDivisor] = React.useState('2');
  const [result, setResult] = React.useState(null);
  const [error, setError] = React.useState(null);

  const run = () => {
    setResult(null); setError(null);
    if (input.trim() === '') { setError({ type: 'ValueError', msg: 'empty input' }); return; }
    if (isNaN(Number(input))) { setError({ type: 'ValueError', msg: `"${input}" is not a number` }); return; }
    if (divisor.trim() === '' || isNaN(Number(divisor))) { setError({ type: 'TypeError', msg: 'divisor must be a number' }); return; }
    if (Number(divisor) === 0) { setError({ type: 'ZeroDivisionError', msg: 'division by zero' }); return; }
    setResult(Number(input) / Number(divisor));
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2 flex-wrap items-end">
        <div><label className="text-xs text-gray-400 block mb-1">Numerator</label>
          <input value={input} onChange={e => setInput(e.target.value)}
            className="w-24 bg-navy-700 border border-navy-500 rounded-lg px-2 py-1.5 text-white text-xs font-mono focus:outline-none focus:border-indigo-500" /></div>
        <div><label className="text-xs text-gray-400 block mb-1">Denominator</label>
          <input value={divisor} onChange={e => setDivisor(e.target.value)}
            className="w-24 bg-navy-700 border border-navy-500 rounded-lg px-2 py-1.5 text-white text-xs font-mono focus:outline-none focus:border-indigo-500" /></div>
        <button onClick={run} className="text-xs btn-primary px-3 py-1.5 rounded-lg">try: divide</button>
      </div>

      {/* try/except flow */}
      <div className="font-mono text-xs space-y-1">
        <div className="text-indigo-300">try:</div>
        <div className="text-gray-300 pl-4">  result = {input} / {divisor}</div>
        <div className={`text-${error ? 'red' : 'gray'}-400`}>except ZeroDivisionError:</div>
        <div className={`text-${error?.type === 'ZeroDivisionError' ? 'red' : 'gray'}-400 pl-4`}>  print("can't divide by zero")</div>
        <div className={`text-${error && error.type !== 'ZeroDivisionError' ? 'red' : 'gray'}-400`}>except (ValueError, TypeError):</div>
        <div className={`text-${error && error.type !== 'ZeroDivisionError' ? 'red' : 'gray'}-400 pl-4`}>  print("bad input")</div>
      </div>

      {result !== null && (
        <div className="rounded-xl border border-green-600/60 bg-green-900/20 px-4 py-2 text-green-300 font-mono text-sm">
          ✓ result = {result.toFixed(4)}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-red-600/60 bg-red-900/20 px-4 py-2 text-red-300 font-mono text-sm">
          ✗ {error.type}: {error.msg}
        </div>
      )}
    </div>
  );
}

// ── Map of lesson IDs to their visualizer ────────────────────────────────────
const VISUALIZER_MAP = {
  // Stage 1 — Variables & I/O
  'l-1-0': () => <VariableBox />,
  'l-1-1': () => <VariableBox />,
  'l-1-2': () => <VariableBox />,
  'l-1-3': () => <VariableBox />,
  'l-1-4': () => <VariableBox />,
  // Extra Stage 1
  'l-1-5': () => <VariableBox />,
  'l-1-6': () => <VariableBox />,

  // Stage 2 — Control flow
  'l-2-0': () => <IfElseViz />,
  'l-2-1': () => <LoopTrace />,
  'l-2-2': () => <LoopTrace />,
  'l-2-3': () => <LoopTrace />,
  'l-2-4': () => <LoopTrace />,
  'l-2-5': () => <LoopTrace />,
  'l-2-6': () => <LoopTrace />,

  // Stage 3 — Collections
  'l-3-0': () => <CollectionViz type="list" />,
  'l-3-1': () => <CollectionViz type="dict" />,
  'l-3-2': () => <CollectionViz type="list" />,
  'l-3-3': () => <CollectionViz type="set" />,
  'l-3-4': () => <CollectionViz type="list" />,
  'l-3-5': () => <CollectionViz type="list" />,
  'l-3-6': () => <CollectionViz type="dict" />,

  // Stage 4 — Functions
  'l-4-0': () => <CallStack />,
  'l-4-1': () => <CallStack />,
  'l-4-2': () => <CallStack />,
  'l-4-3': () => <CallStack />,
  'l-4-4': () => <CallStack />,
  'l-4-5': () => <CallStack />,

  // Stage 5 — OOP
  'l-5-0': () => <OOPDiagram />,
  'l-5-1': () => <OOPDiagram />,
  'l-5-2': () => <OOPDiagram />,
  'l-5-3': () => <OOPDiagram />,
  'l-5-4': () => <OOPDiagram />,
  'l-5-5': () => <OOPDiagram />,

  // Stage 6 — Errors & I/O
  'l-6-0': () => <ExceptionViz />,
  'l-6-1': () => <ExceptionViz />,
  'l-6-2': () => <ExceptionViz />,
  'l-6-3': () => <CollectionViz type="list" />,
  'l-6-4': () => <ExceptionViz />,
  'l-6-5': () => <ExceptionViz />,
};

export default function ConceptVisualizer({ lessonId }) {
  const Viz = VISUALIZER_MAP[lessonId];
  if (!Viz) return null;

  return (
    <div className="rounded-xl border border-indigo-900/60 bg-navy-800/60 overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 bg-indigo-950/50 border-b border-indigo-900/40">
        <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">⚡ Interactive Visualizer</span>
      </div>
      <div className="p-4">
        <Suspense fallback={<div className="text-xs text-gray-400 animate-pulse py-4 text-center">Loading visualizer...</div>}>
          <Viz />
        </Suspense>
      </div>
    </div>
  );
}
