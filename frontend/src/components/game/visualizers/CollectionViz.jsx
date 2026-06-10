import React, { useState } from 'react';

// ── Interactive list / dict / set visualizer ─────────────────────────────────

function ListViz() {
  const [items, setItems] = useState([4, 2, 7, 1, 9, 3]);
  const [input, setInput] = useState('');
  const [highlighted, setHighlighted] = useState(null);
  const [op, setOp] = useState('');

  const flash = (idx, label) => {
    setHighlighted(idx);
    setOp(label);
    setTimeout(() => { setHighlighted(null); setOp(''); }, 1000);
  };

  const doAppend = () => {
    const n = Number(input) || 0;
    setItems(a => [...a, n]);
    flash(items.length, `append(${n})`);
    setInput('');
  };
  const doPop = () => {
    if (!items.length) return;
    flash(items.length - 1, `pop() → ${items[items.length - 1]}`);
    setTimeout(() => setItems(a => a.slice(0, -1)), 600);
  };
  const doSort = () => {
    setItems(a => [...a].sort((x, y) => x - y));
    setOp('sort()');
    setTimeout(() => setOp(''), 900);
  };
  const doReverse = () => {
    setItems(a => [...a].reverse());
    setOp('reverse()');
    setTimeout(() => setOp(''), 900);
  };

  return (
    <div className="space-y-3">
      {/* Array visual */}
      <div className="flex items-end gap-2 overflow-x-auto pb-2">
        {items.map((v, i) => (
          <div key={i} className={`flex flex-col items-center transition-all duration-300 ${highlighted === i ? 'scale-125' : ''}`}>
            <div className={`w-10 flex items-center justify-center font-mono font-bold rounded-lg border-2 text-sm transition-all
              ${highlighted === i
                ? 'bg-yellow-500/30 border-yellow-400 text-yellow-300'
                : 'bg-navy-700 border-navy-500 text-white'}`}
              style={{ height: `${Math.max(30, v * 4 + 20)}px` }}>
              {v}
            </div>
            <span className="text-xs text-gray-500 mt-1">[{i}]</span>
          </div>
        ))}
        {items.length === 0 && <span className="text-gray-500 text-sm">list is empty</span>}
      </div>

      {op && (
        <div className="text-xs font-mono text-green-300 animate-pulse">→ {op}</div>
      )}

      <div className="flex flex-wrap gap-2">
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="value"
          className="w-20 bg-navy-700 border border-navy-500 rounded-lg px-2 py-1.5 text-white text-xs font-mono focus:outline-none focus:border-indigo-500"
          onKeyDown={e => e.key === 'Enter' && doAppend()} />
        <button onClick={doAppend} className="text-xs btn-ghost px-2 py-1.5 rounded-lg">append()</button>
        <button onClick={doPop}    className="text-xs btn-ghost px-2 py-1.5 rounded-lg">pop()</button>
        <button onClick={doSort}   className="text-xs btn-ghost px-2 py-1.5 rounded-lg">sort()</button>
        <button onClick={doReverse} className="text-xs btn-ghost px-2 py-1.5 rounded-lg">reverse()</button>
        <button onClick={() => setItems([])} className="text-xs px-2 py-1.5 rounded-lg text-red-400 hover:bg-red-900/20 border border-red-900/40">clear()</button>
      </div>
      <div className="text-xs text-gray-400 font-mono">Length: {items.length} · {JSON.stringify(items)}</div>
    </div>
  );
}

function DictViz() {
  const [entries, setEntries] = useState([
    ['name', 'Ghost'], ['rank', 'Sgt'], ['kills', 47], ['active', true]
  ]);
  const [key, setKey] = useState('');
  const [val, setVal] = useState('');
  const [lookup, setLookup] = useState('');
  const [lookupResult, setLookupResult] = useState(null);

  const doSet = () => {
    if (!key) return;
    const v = val === 'true' ? true : val === 'false' ? false : isNaN(Number(val)) ? val : Number(val);
    setEntries(e => {
      const idx = e.findIndex(([k]) => k === key);
      if (idx >= 0) { const n = [...e]; n[idx] = [key, v]; return n; }
      return [...e, [key, v]];
    });
    setKey(''); setVal('');
  };
  const doDelete = (k) => setEntries(e => e.filter(([kk]) => kk !== k));
  const doLookup = () => {
    const found = entries.find(([k]) => k === lookup);
    setLookupResult(found ? String(found[1]) : 'KeyError!');
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        {entries.map(([k, v]) => (
          <div key={k} className="flex items-center gap-2 bg-navy-800 border border-navy-600 rounded-xl px-3 py-2 group">
            <span className="text-indigo-300 font-mono text-xs flex-shrink-0">"{k}"</span>
            <span className="text-gray-500 text-xs">→</span>
            <span className="text-yellow-300 font-mono text-xs font-bold flex-1 truncate">
              {typeof v === 'string' ? `"${v}"` : String(v)}
            </span>
            <button onClick={() => doDelete(k)}
              className="text-red-500/50 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-xs">✕</button>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 items-end">
        <input value={key} onChange={e => setKey(e.target.value)} placeholder="key"
          className="w-20 bg-navy-700 border border-navy-500 rounded-lg px-2 py-1.5 text-white text-xs font-mono focus:outline-none focus:border-indigo-500" />
        <input value={val} onChange={e => setVal(e.target.value)} placeholder="value"
          className="w-24 bg-navy-700 border border-navy-500 rounded-lg px-2 py-1.5 text-white text-xs font-mono focus:outline-none focus:border-indigo-500" />
        <button onClick={doSet} className="text-xs btn-ghost px-2 py-1.5 rounded-lg">set</button>
      </div>

      <div className="flex gap-2 items-center">
        <input value={lookup} onChange={e => setLookup(e.target.value)} placeholder="lookup key"
          className="w-28 bg-navy-700 border border-navy-500 rounded-lg px-2 py-1.5 text-white text-xs font-mono focus:outline-none focus:border-indigo-500" />
        <button onClick={doLookup} className="text-xs btn-ghost px-2 py-1.5 rounded-lg">dict[key]</button>
        {lookupResult && (
          <span className={`text-xs font-mono ${lookupResult === 'KeyError!' ? 'text-red-400' : 'text-green-300'}`}>
            → {lookupResult}
          </span>
        )}
      </div>
    </div>
  );
}

function SetViz() {
  const [setA, setSetA] = useState(new Set([1, 2, 3, 4, 5]));
  const [setB, setSetB] = useState(new Set([3, 4, 5, 6, 7]));
  const [op, setOp] = useState('union');

  const OPS = {
    union:        { label: 'A | B  union',        fn: (a, b) => new Set([...a, ...b]),       color: 'text-blue-400' },
    intersection: { label: 'A & B  intersection', fn: (a, b) => new Set([...a].filter(x => b.has(x))), color: 'text-green-400' },
    difference:   { label: 'A - B  difference',   fn: (a, b) => new Set([...a].filter(x => !b.has(x))), color: 'text-red-400' },
    symmetric:    { label: 'A ^ B  symmetric',    fn: (a, b) => new Set([...[...a].filter(x => !b.has(x)), ...[...b].filter(x => !a.has(x))]), color: 'text-yellow-400' },
  };

  const result = OPS[op].fn(setA, setB);
  const all = [...new Set([...setA, ...setB])].sort((a, b) => a - b);

  const cellClass = (n) => {
    const inA = setA.has(n), inB = setB.has(n), inR = result.has(n);
    if (inR) return 'bg-indigo-600 border-indigo-400 text-white scale-110';
    if (inA && inB) return 'bg-navy-700 border-navy-500 text-gray-300';
    if (inA) return 'bg-blue-900/40 border-blue-700 text-blue-300';
    if (inB) return 'bg-purple-900/40 border-purple-700 text-purple-300';
    return 'bg-navy-800 border-navy-600 text-gray-500';
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-3 text-xs">
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-blue-600 rounded" /> Set A: {`{${[...setA].join(', ')}}`}</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-purple-600 rounded" /> Set B: {`{${[...setB].join(', ')}}`}</div>
      </div>

      {/* Venn-style number grid */}
      <div className="flex gap-2 flex-wrap">
        {all.map(n => (
          <div key={n} className={`w-10 h-10 flex items-center justify-center rounded-xl border-2 font-mono font-bold text-sm transition-all duration-300 ${cellClass(n)}`}>
            {n}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {Object.entries(OPS).map(([k, o]) => (
          <button key={k} onClick={() => setOp(k)}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${op === k
              ? 'bg-indigo-600 border-indigo-500 text-white'
              : 'bg-navy-700 border-navy-600 text-gray-400 hover:border-indigo-700'}`}>
            {o.label}
          </button>
        ))}
      </div>
      <div className="text-xs font-mono text-gray-300">
        Result: <span className="text-indigo-300">{`{${[...result].sort((a, b) => a - b).join(', ')}}`}</span>
      </div>
    </div>
  );
}

export default function CollectionVizualizer({ type = 'list' }) {
  const [tab, setTab] = useState(type);
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {['list', 'dict', 'set'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-colors capitalize ${tab === t
              ? 'bg-indigo-600 border-indigo-500 text-white'
              : 'bg-navy-700 border-navy-600 text-gray-400 hover:border-indigo-700'}`}>
            {t}
          </button>
        ))}
      </div>
      {tab === 'list' && <ListViz />}
      {tab === 'dict' && <DictViz />}
      {tab === 'set'  && <SetViz  />}
    </div>
  );
}
