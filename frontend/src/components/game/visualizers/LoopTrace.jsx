import React, { useState, useEffect, useRef } from 'react';

// ── Step-through loop execution tracer ───────────────────────────────────────

const PRESETS = {
  forRange: {
    label: 'for i in range(5)',
    generate: () => {
      const steps = [];
      for (let i = 0; i < 5; i++) {
        steps.push({ vars: { i }, output: `i = ${i}`, condition: `i < 5 → True`, line: `print(f"i = {i}")` });
      }
      steps.push({ vars: { i: 5 }, output: null, condition: `i < 5 → False`, line: 'loop ends' });
      return steps;
    },
    code: `for i in range(5):\n    print(f"i = {i}")`,
  },
  whileCount: {
    label: 'while countdown',
    generate: () => {
      const steps = [];
      for (let n = 5; n > 0; n--) {
        steps.push({ vars: { n }, output: `T-minus ${n}`, condition: `n > 0 → True`, line: `print(f"T-minus {n}")` });
      }
      steps.push({ vars: { n: 0 }, output: null, condition: `n > 0 → False`, line: 'loop ends' });
      return steps;
    },
    code: `n = 5\nwhile n > 0:\n    print(f"T-minus {n}")\n    n -= 1`,
  },
  accumulate: {
    label: 'sum accumulator',
    generate: () => {
      const nums = [3, 7, 2, 9, 4];
      let total = 0;
      const steps = [];
      for (const n of nums) {
        total += n;
        steps.push({ vars: { n, total }, output: `total = ${total}`, condition: `next item`, line: `total += ${n}` });
      }
      return steps;
    },
    code: `nums = [3, 7, 2, 9, 4]\ntotal = 0\nfor n in nums:\n    total += n`,
  },
  nestedLoop: {
    label: 'nested (3×3)',
    generate: () => {
      const steps = [];
      for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
          steps.push({ vars: { i, j, product: i * j }, output: `${i}×${j}=${i * j}`, condition: `i=${i}, j=${j}`, line: `print(${i}*${j})` });
        }
      }
      return steps;
    },
    code: `for i in range(1, 4):\n    for j in range(1, 4):\n        print(i*j)`,
  },
};

export default function LoopTraceVisualizer() {
  const [preset, setPreset] = useState('forRange');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef(null);

  const steps = PRESETS[preset].generate();

  useEffect(() => {
    setStep(0);
    setPlaying(false);
    clearInterval(timerRef.current);
  }, [preset]);

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setStep(s => {
          if (s >= steps.length - 1) { setPlaying(false); return s; }
          return s + 1;
        });
      }, 700);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [playing, steps.length]);

  const current = steps[step];
  const outputLines = steps.slice(0, step + 1).map(s => s.output).filter(Boolean);

  return (
    <div className="space-y-3">
      {/* Preset tabs */}
      <div className="flex gap-2 flex-wrap">
        {Object.entries(PRESETS).map(([key, p]) => (
          <button key={key} onClick={() => setPreset(key)}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${preset === key
              ? 'bg-indigo-600 border-indigo-500 text-white'
              : 'bg-navy-700 border-navy-600 text-gray-400 hover:border-indigo-700'}`}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Code view */}
        <div className="bg-navy-900 border border-navy-600 rounded-xl p-3">
          <div className="text-xs text-gray-500 mb-2">CODE</div>
          <pre className="text-xs text-gray-300 font-mono whitespace-pre leading-relaxed">
            {PRESETS[preset].code}
          </pre>
          <div className="mt-2 text-xs font-mono text-yellow-300 border-t border-navy-700 pt-2">
            ▶ {current.line}
          </div>
        </div>

        {/* Variables */}
        <div className="bg-navy-900 border border-navy-600 rounded-xl p-3">
          <div className="text-xs text-gray-500 mb-2">VARIABLES</div>
          <div className="space-y-1.5">
            {Object.entries(current.vars).map(([k, v]) => (
              <div key={k} className="flex items-center gap-2 bg-navy-800 rounded-lg px-3 py-1.5">
                <span className="text-indigo-300 font-mono text-xs w-12 flex-shrink-0">{k}</span>
                <span className="text-white font-mono text-sm font-bold">{String(v)}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 text-xs text-cyan-400 border-t border-navy-700 pt-2 font-mono">
            {current.condition}
          </div>
        </div>
      </div>

      {/* Output console */}
      <div className="bg-black/40 border border-navy-700 rounded-xl p-3">
        <div className="text-xs text-gray-500 mb-2">OUTPUT SO FAR</div>
        <div className="space-y-0.5 max-h-24 overflow-y-auto">
          {outputLines.length === 0
            ? <span className="text-xs text-gray-600 font-mono">—</span>
            : outputLines.map((l, i) => (
              <div key={i} className={`text-xs font-mono ${i === outputLines.length - 1 ? 'text-green-300' : 'text-green-500/60'}`}>
                {l}
              </div>
            ))
          }
        </div>
      </div>

      {/* Progress + controls */}
      <div className="flex items-center gap-3">
        <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
          className="text-xs px-3 py-1.5 btn-ghost rounded-lg disabled:opacity-30">←</button>

        <div className="flex-1 h-1.5 bg-navy-700 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-500 transition-all duration-300 rounded-full"
            style={{ width: `${(step / (steps.length - 1)) * 100}%` }} />
        </div>

        <span className="text-xs text-gray-500 font-mono w-16 text-center">
          {step + 1}/{steps.length}
        </span>

        <button onClick={() => setPlaying(p => !p)}
          className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${playing
            ? 'bg-red-900/30 border-red-700 text-red-300'
            : 'bg-green-900/30 border-green-700 text-green-300'}`}>
          {playing ? '⏸ Pause' : '▶ Play'}
        </button>

        <button onClick={() => { setStep(s => Math.min(steps.length - 1, s + 1)); }} disabled={step === steps.length - 1}
          className="text-xs px-3 py-1.5 btn-ghost rounded-lg disabled:opacity-30">→</button>
      </div>
    </div>
  );
}
