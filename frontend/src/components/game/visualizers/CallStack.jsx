import React, { useState, useEffect, useRef } from 'react';

// ── Animated call stack visualizer ───────────────────────────────────────────

const SCENARIOS = {
  factorial: {
    label: 'factorial(4)',
    frames: [
      { fn: 'factorial(4)', depth: 0, returning: false, retVal: null, note: 'n=4 → call factorial(3)' },
      { fn: 'factorial(3)', depth: 1, returning: false, retVal: null, note: 'n=3 → call factorial(2)' },
      { fn: 'factorial(2)', depth: 2, returning: false, retVal: null, note: 'n=2 → call factorial(1)' },
      { fn: 'factorial(1)', depth: 3, returning: false, retVal: null, note: 'n=1 → base case! return 1' },
      { fn: 'factorial(1)', depth: 3, returning: true,  retVal: 1,    note: '← returns 1' },
      { fn: 'factorial(2)', depth: 2, returning: true,  retVal: 2,    note: '← returns 2 * 1 = 2' },
      { fn: 'factorial(3)', depth: 1, returning: true,  retVal: 6,    note: '← returns 3 * 2 = 6' },
      { fn: 'factorial(4)', depth: 0, returning: true,  retVal: 24,   note: '← returns 4 * 6 = 24 ✓' },
    ],
    code: `def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)`,
  },
  fibonacci: {
    label: 'fib(4)',
    frames: [
      { fn: 'fib(4)',  depth: 0, returning: false, retVal: null, note: 'fib(4) → calls fib(3) + fib(2)' },
      { fn: 'fib(3)',  depth: 1, returning: false, retVal: null, note: 'fib(3) → calls fib(2) + fib(1)' },
      { fn: 'fib(2)',  depth: 2, returning: false, retVal: null, note: 'fib(2) → calls fib(1) + fib(0)' },
      { fn: 'fib(1)',  depth: 3, returning: true,  retVal: 1,    note: 'base case → 1' },
      { fn: 'fib(0)',  depth: 3, returning: true,  retVal: 0,    note: 'base case → 0' },
      { fn: 'fib(2)',  depth: 2, returning: true,  retVal: 1,    note: '← 1 + 0 = 1' },
      { fn: 'fib(1)',  depth: 2, returning: true,  retVal: 1,    note: 'base case → 1' },
      { fn: 'fib(3)',  depth: 1, returning: true,  retVal: 2,    note: '← 1 + 1 = 2' },
      { fn: 'fib(2)',  depth: 1, returning: true,  retVal: 1,    note: '← 1 (from earlier)' },
      { fn: 'fib(4)',  depth: 0, returning: true,  retVal: 3,    note: '← 2 + 1 = 3 ✓' },
    ],
    code: `def fib(n):\n    if n <= 1:\n        return n\n    return fib(n-1) + fib(n-2)`,
  },
  closure: {
    label: 'make_counter()',
    frames: [
      { fn: 'make_counter()',  depth: 0, returning: false, retVal: null, note: 'creates count=[0], returns inc' },
      { fn: '→ inc() #1',     depth: 0, returning: false, retVal: null, note: 'count[0] += 1 → count=[1]' },
      { fn: '→ inc() #1',     depth: 0, returning: true,  retVal: 1,    note: 'returns 1' },
      { fn: '→ inc() #2',     depth: 0, returning: false, retVal: null, note: 'count[0] += 1 → count=[2]' },
      { fn: '→ inc() #2',     depth: 0, returning: true,  retVal: 2,    note: 'returns 2' },
      { fn: '→ inc() #3',     depth: 0, returning: false, retVal: null, note: 'count[0] += 1 → count=[3]' },
      { fn: '→ inc() #3',     depth: 0, returning: true,  retVal: 3,    note: 'returns 3 — closure persists!' },
    ],
    code: `def make_counter():\n    count = [0]\n    def inc():\n        count[0] += 1\n        return count[0]\n    return inc`,
  },
};

const DEPTH_COLORS = [
  'border-indigo-500 bg-indigo-900/30',
  'border-blue-500   bg-blue-900/30',
  'border-cyan-500   bg-cyan-900/30',
  'border-green-500  bg-green-900/30',
  'border-yellow-500 bg-yellow-900/30',
];

export default function CallStackVisualizer() {
  const [scenario, setScenario] = useState('factorial');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef(null);

  const frames = SCENARIOS[scenario].frames;
  const cur = frames[step];

  // Build the visible stack (push on non-returning, pop on returning)
  const stack = [];
  for (let i = 0; i <= step; i++) {
    const f = frames[i];
    if (!f.returning) stack.push(f);
    else if (stack.length) stack.pop();
  }

  useEffect(() => { setStep(0); setPlaying(false); }, [scenario]);

  useEffect(() => {
    if (playing) {
      timer.current = setInterval(() => {
        setStep(s => {
          if (s >= frames.length - 1) { setPlaying(false); return s; }
          return s + 1;
        });
      }, 900);
    } else clearInterval(timer.current);
    return () => clearInterval(timer.current);
  }, [playing, frames.length]);

  return (
    <div className="space-y-3">
      {/* Scenario tabs */}
      <div className="flex gap-2 flex-wrap">
        {Object.entries(SCENARIOS).map(([k, s]) => (
          <button key={k} onClick={() => setScenario(k)}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${scenario === k
              ? 'bg-indigo-600 border-indigo-500 text-white'
              : 'bg-navy-700 border-navy-600 text-gray-400 hover:border-indigo-700'}`}>
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Code */}
        <div className="bg-navy-900 border border-navy-600 rounded-xl p-3">
          <div className="text-xs text-gray-500 mb-2">CODE</div>
          <pre className="text-xs text-gray-300 font-mono whitespace-pre">{SCENARIOS[scenario].code}</pre>
        </div>

        {/* Stack */}
        <div className="bg-navy-900 border border-navy-600 rounded-xl p-3">
          <div className="text-xs text-gray-500 mb-2 flex items-center justify-between">
            <span>CALL STACK</span>
            <span className="text-indigo-400">depth: {stack.length}</span>
          </div>
          <div className="space-y-1.5 min-h-[80px]">
            {/* Stack renders bottom-to-top visually but we show newest on top */}
            {[...stack].reverse().map((f, i) => (
              <div key={i}
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center justify-between
                  transition-all duration-300 ${DEPTH_COLORS[f.depth % DEPTH_COLORS.length]}`}>
                <span className="text-white">{f.fn}</span>
                <span className="text-gray-500 text-xs">frame {f.depth}</span>
              </div>
            ))}
            {stack.length === 0 && (
              <div className="text-xs text-gray-600 italic text-center py-4">stack empty</div>
            )}
          </div>
        </div>
      </div>

      {/* Current step info */}
      <div className={`rounded-xl border px-4 py-2.5 text-sm font-mono transition-colors ${cur.returning
        ? 'border-green-700/60 bg-green-950/20 text-green-300'
        : 'border-indigo-700/60 bg-indigo-950/20 text-indigo-300'}`}>
        {cur.note}
        {cur.returning && cur.retVal !== null && (
          <span className="ml-2 text-yellow-400 font-bold">→ {cur.retVal}</span>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
          className="text-xs px-3 py-1.5 btn-ghost rounded-lg disabled:opacity-30">←</button>
        <div className="flex-1 h-1.5 bg-navy-700 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-500 transition-all rounded-full"
            style={{ width: `${(step / (frames.length - 1)) * 100}%` }} />
        </div>
        <span className="text-xs text-gray-500 font-mono">{step + 1}/{frames.length}</span>
        <button onClick={() => setPlaying(p => !p)}
          className={`text-xs px-3 py-1.5 rounded-lg border ${playing ? 'bg-red-900/30 border-red-700 text-red-300' : 'bg-green-900/30 border-green-700 text-green-300'}`}>
          {playing ? '⏸' : '▶'}
        </button>
        <button onClick={() => setStep(s => Math.min(frames.length - 1, s + 1))} disabled={step === frames.length - 1}
          className="text-xs px-3 py-1.5 btn-ghost rounded-lg disabled:opacity-30">→</button>
      </div>
    </div>
  );
}
