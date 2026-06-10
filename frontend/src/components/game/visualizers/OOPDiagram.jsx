import React, { useState } from 'react';

// ── OOP class / inheritance diagram ─────────────────────────────────────────

const DIAGRAMS = {
  basic: {
    label: 'Class & Objects',
    classes: [
      {
        name: 'Soldier',
        color: 'border-indigo-500 bg-indigo-900/20',
        headerColor: 'bg-indigo-700/50',
        attrs: ['name: str', 'rank: str', 'hp: int = 100'],
        methods: ['__init__(name, rank, hp)', 'take_damage(amount)', 'heal(amount)', '__str__()'],
        instances: [
          { label: 'ghost = Soldier("Ghost","Sgt")', attrs: ['name="Ghost"', 'rank="Sgt"', 'hp=100'] },
          { label: 'soap = Soldier("Soap","Cpl",120)', attrs: ['name="Soap"', 'rank="Cpl"', 'hp=120'] },
        ],
      },
    ],
  },
  inheritance: {
    label: 'Inheritance',
    classes: [
      {
        name: 'BankAccount',
        color: 'border-blue-500 bg-blue-900/20',
        headerColor: 'bg-blue-700/50',
        attrs: ['owner: str', '_balance: float'],
        methods: ['deposit(amount)', 'withdraw(amount)', 'balance (property)'],
        parent: null,
      },
      {
        name: 'SavingsAccount',
        color: 'border-green-500 bg-green-900/20',
        headerColor: 'bg-green-700/50',
        attrs: ['(inherits all)'],
        methods: ['add_interest(rate)'],
        parent: 'BankAccount',
        note: 'extends →',
      },
      {
        name: 'CheckingAccount',
        color: 'border-orange-500 bg-orange-900/20',
        headerColor: 'bg-orange-700/50',
        attrs: ['FEE = 2  (class attr)'],
        methods: ['withdraw(amount)  ← overrides!'],
        parent: 'BankAccount',
        note: 'extends →',
      },
    ],
  },
  polymorphism: {
    label: 'Polymorphism',
    classes: [
      {
        name: 'Shape',
        color: 'border-gray-500 bg-gray-900/20',
        headerColor: 'bg-gray-700/50',
        attrs: ['(abstract)'],
        methods: ['area() → NotImplementedError'],
        parent: null,
      },
      {
        name: 'Circle',
        color: 'border-red-500 bg-red-900/20',
        headerColor: 'bg-red-700/50',
        attrs: ['r: float'],
        methods: ['area() → π × r²'],
        parent: 'Shape',
      },
      {
        name: 'Rectangle',
        color: 'border-yellow-500 bg-yellow-900/20',
        headerColor: 'bg-yellow-700/50',
        attrs: ['w: float', 'h: float'],
        methods: ['area() → w × h'],
        parent: 'Shape',
      },
      {
        name: 'Triangle',
        color: 'border-purple-500 bg-purple-900/20',
        headerColor: 'bg-purple-700/50',
        attrs: ['b: float', 'h: float'],
        methods: ['area() → ½ × b × h'],
        parent: 'Shape',
      },
    ],
    polyNote: 'for shape in shapes: shape.area()  ← same call, different result!',
  },
};

function ClassCard({ cls, showInstances }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <div className={`rounded-xl border-2 overflow-hidden ${cls.color} font-mono text-xs`} style={{ minWidth: 180 }}>
      <div className={`${cls.headerColor} px-3 py-2 flex items-center justify-between`}>
        <span className="font-bold text-white text-sm">{cls.name}</span>
        {cls.parent && (
          <span className="text-xs text-gray-300 opacity-70">extends {cls.parent}</span>
        )}
      </div>
      {expanded && (
        <>
          <div className="px-3 py-2 border-t border-white/10">
            {cls.attrs.map((a, i) => (
              <div key={i} className="text-cyan-300">{a}</div>
            ))}
          </div>
          <div className="px-3 py-2 border-t border-white/10">
            {cls.methods.map((m, i) => (
              <div key={i} className="text-green-300">{m}</div>
            ))}
          </div>
        </>
      )}
      {cls.instances && showInstances && (
        <div className="border-t border-white/10">
          {cls.instances.map((inst, i) => (
            <div key={i} className="px-3 py-2 bg-black/20 border-b border-white/10 last:border-b-0">
              <div className="text-yellow-300 mb-1 text-xs">{inst.label}</div>
              {inst.attrs.map((a, j) => <div key={j} className="text-gray-300 pl-2">{a}</div>)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function OOPDiagramVisualizer() {
  const [diagram, setDiagram] = useState('basic');
  const [showInst, setShowInst] = useState(true);

  const d = DIAGRAMS[diagram];

  // Arrange: parent first then children
  const parent = d.classes.find(c => !c.parent);
  const children = d.classes.filter(c => c.parent);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {Object.entries(DIAGRAMS).map(([k, v]) => (
            <button key={k} onClick={() => setDiagram(k)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${diagram === k
                ? 'bg-indigo-600 border-indigo-500 text-white'
                : 'bg-navy-700 border-navy-600 text-gray-400 hover:border-indigo-700'}`}>
              {v.label}
            </button>
          ))}
        </div>
        {d.classes.some(c => c.instances) && (
          <button onClick={() => setShowInst(v => !v)}
            className="text-xs btn-ghost px-3 py-1.5 rounded-lg">
            {showInst ? 'Hide instances' : 'Show instances'}
          </button>
        )}
      </div>

      {/* Diagram layout */}
      <div className="bg-navy-900 border border-navy-600 rounded-xl p-4 overflow-x-auto">
        {parent && (
          <div className="flex flex-col items-center gap-4">
            <ClassCard cls={parent} showInstances={showInst} />
            {children.length > 0 && (
              <>
                <div className="w-px h-6 bg-gray-500" />
                <div className="flex gap-4 flex-wrap justify-center">
                  {children.map((c, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <div className="w-px h-4 bg-gray-500" />
                      <ClassCard cls={c} showInstances={showInst} />
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
        {!parent && (
          <div className="flex gap-4 flex-wrap">
            {d.classes.map((c, i) => <ClassCard key={i} cls={c} showInstances={showInst} />)}
          </div>
        )}
      </div>

      {d.polyNote && (
        <div className="bg-yellow-900/20 border border-yellow-800/40 rounded-xl px-4 py-2.5 text-xs font-mono text-yellow-300">
          {d.polyNote}
        </div>
      )}
    </div>
  );
}
