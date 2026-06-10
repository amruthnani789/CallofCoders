import React, { useState } from 'react';

// ── Memory-box visualizer for variable assignment ────────────────────────────
const TYPE_COLORS = {
  int:    { bg: 'bg-blue-900/40',   border: 'border-blue-600',   text: 'text-blue-300',   label: 'int'    },
  float:  { bg: 'bg-cyan-900/40',   border: 'border-cyan-600',   text: 'text-cyan-300',   label: 'float'  },
  str:    { bg: 'bg-green-900/40',  border: 'border-green-600',  text: 'text-green-300',  label: 'str'    },
  bool:   { bg: 'bg-yellow-900/40', border: 'border-yellow-600', text: 'text-yellow-300', label: 'bool'   },
  list:   { bg: 'bg-purple-900/40', border: 'border-purple-600', text: 'text-purple-300', label: 'list'   },
  dict:   { bg: 'bg-orange-900/40', border: 'border-orange-600', text: 'text-orange-300', label: 'dict'   },
  none:   { bg: 'bg-gray-800',      border: 'border-gray-600',   text: 'text-gray-400',   label: 'None'   },
};

function detectType(val) {
  if (val === null || val === undefined || val === 'None') return 'none';
  if (typeof val === 'boolean' || val === 'True' || val === 'False') return 'bool';
  if (typeof val === 'number' && Number.isInteger(val)) return 'int';
  if (typeof val === 'number') return 'float';
  if (typeof val === 'string') {
    if (!isNaN(Number(val)) && val.includes('.')) return 'float';
    if (!isNaN(Number(val)) && val.trim() !== '') return 'int';
    return 'str';
  }
  if (Array.isArray(val)) return 'list';
  if (typeof val === 'object') return 'dict';
  return 'str';
}

function MemoryCell({ name, value, animated }) {
  const type = detectType(value);
  const c = TYPE_COLORS[type];
  const display = Array.isArray(value) ? `[${value.join(', ')}]` : String(value);

  return (
    <div className={`flex flex-col rounded-xl border-2 ${c.border} ${c.bg} overflow-hidden
      ${animated ? 'animate-[fadeIn_0.4s_ease-out]' : ''}`}
      style={{ minWidth: 80 }}>
      {/* Variable name box */}
      <div className="bg-navy-700/80 px-3 py-1 text-xs font-mono text-white border-b border-navy-600 text-center">
        {name}
      </div>
      {/* Value box */}
      <div className={`px-3 py-2 text-center font-mono text-base font-bold ${c.text}`}>
        {display}
      </div>
      {/* Type tag */}
      <div className="bg-navy-800/60 px-2 py-0.5 text-center">
        <span className={`text-xs ${c.text} opacity-70`}>{c.label}</span>
      </div>
    </div>
  );
}

const PRESETS = [
  {
    label: 'Basic Types',
    vars: [
      { name: 'name', value: '"Ghost"' },
      { name: 'rank', value: 1 },
      { name: 'score', value: 98.6 },
      { name: 'active', value: 'True' },
    ],
  },
  {
    label: 'Type Conversion',
    steps: [
      [{ name: 'age_str', value: '"22"' }],
      [{ name: 'age_str', value: '"22"' }, { name: 'age_int', value: 22 }],
      [{ name: 'age_str', value: '"22"' }, { name: 'age_int', value: 22 }, { name: 'age_float', value: 22.0 }],
    ],
  },
  {
    label: 'Reassignment',
    steps: [
      [{ name: 'hp', value: 100 }],
      [{ name: 'hp', value: 65 }],
      [{ name: 'hp', value: 80 }],
    ],
    stepLabels: ['hp = 100', 'hp -= 35  (damage)', 'hp += 15  (heal)'],
  },
];

export default function VariableBoxVisualizer() {
  const [preset, setPreset] = useState(0);
  const [step, setStep] = useState(0);

  const p = PRESETS[preset];
  const vars = p.steps ? p.steps[step] : p.vars;

  return (
    <div className="space-y-3">
      {/* Preset selector */}
      <div className="flex gap-2 flex-wrap">
        {PRESETS.map((pr, i) => (
          <button key={i} onClick={() => { setPreset(i); setStep(0); }}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${preset === i
              ? 'bg-indigo-600 border-indigo-500 text-white'
              : 'bg-navy-700 border-navy-600 text-gray-400 hover:border-indigo-700'}`}>
            {pr.label}
          </button>
        ))}
      </div>

      {/* Memory visualization */}
      <div className="bg-navy-900 border border-navy-600 rounded-xl p-4">
        <div className="text-xs text-gray-500 mb-3 font-mono">MEMORY</div>
        <div className="flex gap-3 flex-wrap">
          {vars.map((v, i) => (
            <MemoryCell key={v.name + step} name={v.name} value={v.value} animated={true} />
          ))}
        </div>
      </div>

      {/* Step controls */}
      {p.steps && (
        <div className="flex items-center gap-3">
          <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
            className="text-xs px-3 py-1.5 rounded-lg btn-ghost disabled:opacity-30">← Prev</button>
          <div className="flex-1 text-center">
            <code className="text-sm text-green-300 bg-navy-800 px-3 py-1 rounded-lg">
              {p.stepLabels ? p.stepLabels[step] : `Step ${step + 1}`}
            </code>
          </div>
          <button onClick={() => setStep(s => Math.min(p.steps.length - 1, s + 1))} disabled={step === p.steps.length - 1}
            className="text-xs px-3 py-1.5 rounded-lg btn-ghost disabled:opacity-30">Next →</button>
        </div>
      )}

      {/* Type legend */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(TYPE_COLORS).filter(([k]) => k !== 'none').map(([type, c]) => (
          <span key={type} className={`text-xs px-2 py-0.5 rounded border ${c.border} ${c.bg} ${c.text}`}>
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}
