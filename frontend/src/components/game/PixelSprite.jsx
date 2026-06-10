import React, { useState, useEffect } from 'react';

// ─── Pure CSS pixel-art sprites using box-shadow pixel matrices ──────────────
// Each sprite is a 1×1 div; pixels are painted via box-shadow offsets.
// Color palette: indigo, purple, green, gold, red, cyan

const SCALE = 3; // px per pixel

// ── Sprite pixel data (column, row, color) ───────────────────────────────────
const SPRITES = {
  warrior: {
    // 12×16 warrior with sword
    frames: [
      // frame 0 – idle
      [
        [5,0,'#f5c5a0'],[6,0,'#f5c5a0'], // head
        [4,1,'#f5c5a0'],[5,1,'#f5c5a0'],[6,1,'#f5c5a0'],[7,1,'#f5c5a0'],
        [4,2,'#2a1a0a'],[5,2,'#f5c5a0'],[6,2,'#f5c5a0'],[7,2,'#2a1a0a'], // eyes
        [4,3,'#f5c5a0'],[5,3,'#f5c5a0'],[6,3,'#f5c5a0'],[7,3,'#f5c5a0'],
        [3,4,'#4f46e5'],[4,4,'#4f46e5'],[5,4,'#4f46e5'],[6,4,'#4f46e5'],[7,4,'#4f46e5'],[8,4,'#4f46e5'], // chest
        [2,5,'#a0a0c0'],[3,5,'#4f46e5'],[4,5,'#4f46e5'],[5,5,'#4f46e5'],[6,5,'#4f46e5'],[7,5,'#4f46e5'],[8,5,'#4f46e5'],[9,5,'#c0c0e0'], // arms
        [2,6,'#c0c0e0'],[3,6,'#4f46e5'],[4,6,'#4f46e5'],[5,6,'#4f46e5'],[6,6,'#4f46e5'],[7,6,'#4f46e5'],[8,6,'#4f46e5'],[10,6,'#e0e040'],
        [3,7,'#4f46e5'],[4,7,'#4f46e5'],[5,7,'#4f46e5'],[6,7,'#4f46e5'],[7,7,'#4f46e5'],[8,7,'#4f46e5'],[11,7,'#e0e040'],
        [4,8,'#334155'],[5,8,'#334155'],[6,8,'#334155'],[7,8,'#334155'],
        [4,9,'#334155'],[5,9,'#334155'],[6,9,'#334155'],[7,9,'#334155'],
        [4,10,'#1e2a3a'],[5,10,'#1e2a3a'],[6,10,'#1e2a3a'],[7,10,'#1e2a3a'],
        [4,11,'#2a3a4a'],[5,11,'#2a3a4a'],[6,11,'#2a3a4a'],[7,11,'#2a3a4a'],
        [3,12,'#2a3a4a'],[4,12,'#2a3a4a'],[7,12,'#2a3a4a'],[8,12,'#2a3a4a'],
        [3,13,'#1e2a3a'],[4,13,'#1e2a3a'],[7,13,'#1e2a3a'],[8,13,'#1e2a3a'],
      ],
      // frame 1 – walk
      [
        [5,0,'#f5c5a0'],[6,0,'#f5c5a0'],
        [4,1,'#f5c5a0'],[5,1,'#f5c5a0'],[6,1,'#f5c5a0'],[7,1,'#f5c5a0'],
        [4,2,'#2a1a0a'],[5,2,'#f5c5a0'],[6,2,'#f5c5a0'],[7,2,'#2a1a0a'],
        [4,3,'#f5c5a0'],[5,3,'#f5c5a0'],[6,3,'#f5c5a0'],[7,3,'#f5c5a0'],
        [3,4,'#4f46e5'],[4,4,'#4f46e5'],[5,4,'#4f46e5'],[6,4,'#4f46e5'],[7,4,'#4f46e5'],[8,4,'#4f46e5'],
        [3,5,'#a0a0c0'],[4,5,'#4f46e5'],[5,5,'#4f46e5'],[6,5,'#4f46e5'],[7,5,'#4f46e5'],[8,5,'#4f46e5'],[9,5,'#c0c0e0'],
        [3,6,'#c0c0e0'],[4,6,'#4f46e5'],[5,6,'#4f46e5'],[6,6,'#4f46e5'],[7,6,'#4f46e5'],[8,6,'#4f46e5'],[10,6,'#e0e040'],
        [4,7,'#4f46e5'],[5,7,'#4f46e5'],[6,7,'#4f46e5'],[7,7,'#4f46e5'],[11,7,'#e0e040'],
        [4,8,'#334155'],[5,8,'#334155'],[6,8,'#334155'],[7,8,'#334155'],
        [5,9,'#334155'],[6,9,'#334155'],[7,9,'#334155'],[8,9,'#334155'],
        [5,10,'#1e2a3a'],[6,10,'#1e2a3a'],[7,10,'#1e2a3a'],[8,10,'#1e2a3a'],
        [3,10,'#2a3a4a'],[4,10,'#2a3a4a'],
        [3,11,'#1e2a3a'],[4,11,'#1e2a3a'],
        [6,11,'#2a3a4a'],[7,11,'#2a3a4a'],[8,11,'#2a3a4a'],
      ],
    ],
    w: 14, h: 16,
  },

  mage: {
    frames: [
      [
        [5,0,'#a78bfa'],[6,0,'#a78bfa'], // hat top
        [4,1,'#7c3aed'],[5,1,'#a78bfa'],[6,1,'#a78bfa'],[7,1,'#7c3aed'],
        [3,2,'#7c3aed'],[4,2,'#f5c5a0'],[5,2,'#f5c5a0'],[6,2,'#f5c5a0'],[7,2,'#f5c5a0'],[8,2,'#7c3aed'],
        [3,3,'#7c3aed'],[4,3,'#2a1a0a'],[5,3,'#f5c5a0'],[6,3,'#f5c5a0'],[7,3,'#2a1a0a'],[8,3,'#7c3aed'],
        [3,4,'#7c3aed'],[4,4,'#f5c5a0'],[5,4,'#f5c5a0'],[6,4,'#f5c5a0'],[7,4,'#f5c5a0'],[8,4,'#7c3aed'],
        [2,5,'#4c1d95'],[3,5,'#4c1d95'],[4,5,'#7c3aed'],[5,5,'#7c3aed'],[6,5,'#7c3aed'],[7,5,'#7c3aed'],[8,5,'#4c1d95'],[9,5,'#4c1d95'],
        [1,6,'#c4b5fd'],[2,6,'#4c1d95'],[3,6,'#7c3aed'],[4,6,'#7c3aed'],[5,6,'#7c3aed'],[6,6,'#7c3aed'],[7,6,'#7c3aed'],[8,6,'#7c3aed'],[9,6,'#4c1d95'],[11,6,'#67e8f9'],
        [1,7,'#c4b5fd'],[2,7,'#4c1d95'],[3,7,'#7c3aed'],[4,7,'#7c3aed'],[5,7,'#7c3aed'],[6,7,'#7c3aed'],[7,7,'#7c3aed'],[8,7,'#7c3aed'],[9,7,'#4c1d95'],[11,7,'#67e8f9'],[12,7,'#ffffff'],
        [4,8,'#4c1d95'],[5,8,'#4c1d95'],[6,8,'#4c1d95'],[7,8,'#4c1d95'],
        [4,9,'#4c1d95'],[5,9,'#7c3aed'],[6,9,'#7c3aed'],[7,9,'#4c1d95'],
        [3,10,'#4c1d95'],[4,10,'#4c1d95'],[7,10,'#4c1d95'],[8,10,'#4c1d95'],
        [3,11,'#2a1a5a'],[4,11,'#2a1a5a'],[7,11,'#2a1a5a'],[8,11,'#2a1a5a'],
        [3,12,'#2a1a5a'],[4,12,'#2a1a5a'],[7,12,'#2a1a5a'],[8,12,'#2a1a5a'],
      ],
      [
        [5,0,'#a78bfa'],[6,0,'#a78bfa'],
        [4,1,'#7c3aed'],[5,1,'#a78bfa'],[6,1,'#a78bfa'],[7,1,'#7c3aed'],
        [3,2,'#7c3aed'],[4,2,'#f5c5a0'],[5,2,'#f5c5a0'],[6,2,'#f5c5a0'],[7,2,'#f5c5a0'],[8,2,'#7c3aed'],
        [3,3,'#7c3aed'],[4,3,'#2a1a0a'],[5,3,'#f5c5a0'],[6,3,'#f5c5a0'],[7,3,'#2a1a0a'],[8,3,'#7c3aed'],
        [3,4,'#7c3aed'],[4,4,'#f5c5a0'],[5,4,'#f5c5a0'],[6,4,'#f5c5a0'],[7,4,'#f5c5a0'],[8,4,'#7c3aed'],
        [2,5,'#4c1d95'],[3,5,'#4c1d95'],[4,5,'#7c3aed'],[5,5,'#7c3aed'],[6,5,'#7c3aed'],[7,5,'#7c3aed'],[8,5,'#4c1d95'],[9,5,'#4c1d95'],
        [2,6,'#c4b5fd'],[3,6,'#7c3aed'],[4,6,'#7c3aed'],[5,6,'#7c3aed'],[6,6,'#7c3aed'],[7,6,'#7c3aed'],[8,6,'#7c3aed'],[9,6,'#4c1d95'],[11,6,'#67e8f9'],
        [1,7,'#c4b5fd'],[2,7,'#4c1d95'],[3,7,'#7c3aed'],[4,7,'#7c3aed'],[5,7,'#7c3aed'],[6,7,'#7c3aed'],[7,7,'#7c3aed'],[8,7,'#7c3aed'],[9,7,'#4c1d95'],[11,7,'#67e8f9'],[12,7,'#c4b5fd'],
        [4,8,'#4c1d95'],[5,8,'#4c1d95'],[6,8,'#4c1d95'],[7,8,'#4c1d95'],
        [4,9,'#4c1d95'],[5,9,'#7c3aed'],[6,9,'#7c3aed'],[7,9,'#4c1d95'],
        [4,10,'#4c1d95'],[5,10,'#4c1d95'],[6,10,'#2a1a5a'],[7,10,'#2a1a5a'],[8,10,'#2a1a5a'],
        [4,11,'#2a1a5a'],[5,11,'#2a1a5a'],[6,11,'#2a1a5a'],
        [3,11,'#2a1a5a'],[3,12,'#2a1a5a'],[4,12,'#2a1a5a'],
      ],
    ],
    w: 14, h: 16,
  },

  archer: {
    frames: [
      [
        [5,0,'#f5c5a0'],[6,0,'#f5c5a0'],
        [4,1,'#4ade80'],[5,1,'#f5c5a0'],[6,1,'#f5c5a0'],[7,1,'#4ade80'],
        [4,2,'#2a1a0a'],[5,2,'#f5c5a0'],[6,2,'#f5c5a0'],[7,2,'#2a1a0a'],
        [4,3,'#f5c5a0'],[5,3,'#f5c5a0'],[6,3,'#f5c5a0'],[7,3,'#f5c5a0'],
        [3,4,'#15803d'],[4,4,'#4ade80'],[5,4,'#4ade80'],[6,4,'#4ade80'],[7,4,'#4ade80'],[8,4,'#15803d'],
        [2,5,'#c8a06a'],[3,5,'#4ade80'],[4,5,'#4ade80'],[5,5,'#4ade80'],[6,5,'#4ade80'],[7,5,'#4ade80'],[8,5,'#4ade80'],[10,5,'#c8a06a'],
        [2,6,'#c8a06a'],[3,6,'#4ade80'],[4,6,'#4ade80'],[5,6,'#4ade80'],[6,6,'#4ade80'],[7,6,'#4ade80'],[8,6,'#4ade80'],[11,6,'#c8a06a'],
        [4,7,'#4ade80'],[5,7,'#4ade80'],[6,7,'#4ade80'],[7,7,'#4ade80'],
        [4,8,'#422006'],[5,8,'#422006'],[6,8,'#422006'],[7,8,'#422006'],
        [4,9,'#422006'],[5,9,'#422006'],[6,9,'#422006'],[7,9,'#422006'],
        [3,10,'#422006'],[4,10,'#422006'],[7,10,'#422006'],[8,10,'#422006'],
        [3,11,'#2d1504'],[4,11,'#2d1504'],[7,11,'#2d1504'],[8,11,'#2d1504'],
      ],
      [
        [5,0,'#f5c5a0'],[6,0,'#f5c5a0'],
        [4,1,'#4ade80'],[5,1,'#f5c5a0'],[6,1,'#f5c5a0'],[7,1,'#4ade80'],
        [4,2,'#2a1a0a'],[5,2,'#f5c5a0'],[6,2,'#f5c5a0'],[7,2,'#2a1a0a'],
        [4,3,'#f5c5a0'],[5,3,'#f5c5a0'],[6,3,'#f5c5a0'],[7,3,'#f5c5a0'],
        [3,4,'#15803d'],[4,4,'#4ade80'],[5,4,'#4ade80'],[6,4,'#4ade80'],[7,4,'#4ade80'],[8,4,'#15803d'],
        [3,5,'#c8a06a'],[4,5,'#4ade80'],[5,5,'#4ade80'],[6,5,'#4ade80'],[7,5,'#4ade80'],[8,5,'#4ade80'],[9,5,'#c8a06a'],
        [2,6,'#c8a06a'],[3,6,'#4ade80'],[4,6,'#4ade80'],[5,6,'#4ade80'],[6,6,'#4ade80'],[7,6,'#4ade80'],[8,6,'#4ade80'],[11,6,'#c8a06a'],
        [4,7,'#4ade80'],[5,7,'#4ade80'],[6,7,'#4ade80'],[7,7,'#4ade80'],
        [4,8,'#422006'],[5,8,'#422006'],[6,8,'#422006'],[7,8,'#422006'],
        [5,9,'#422006'],[6,9,'#422006'],[7,9,'#422006'],[8,9,'#422006'],
        [5,10,'#422006'],[6,10,'#422006'],[7,10,'#422006'],[8,10,'#422006'],
        [3,10,'#2d1504'],[4,10,'#2d1504'],[3,11,'#2d1504'],[4,11,'#2d1504'],
        [7,11,'#2d1504'],[8,11,'#2d1504'],
      ],
    ],
    w: 14, h: 14,
  },

  admin: {
    // Red armor admin with crown
    frames: [
      [
        [5,0,'#fbbf24'],[6,0,'#fbbf24'],[7,0,'#fbbf24'], // crown
        [4,1,'#f59e0b'],[5,1,'#fbbf24'],[6,1,'#fbbf24'],[7,1,'#fbbf24'],[8,1,'#f59e0b'],
        [4,2,'#f5c5a0'],[5,2,'#f5c5a0'],[6,2,'#f5c5a0'],[7,2,'#f5c5a0'],
        [4,3,'#1a1a2a'],[5,3,'#f5c5a0'],[6,3,'#f5c5a0'],[7,3,'#1a1a2a'],
        [4,4,'#f5c5a0'],[5,4,'#f5c5a0'],[6,4,'#f5c5a0'],[7,4,'#f5c5a0'],
        [3,5,'#dc2626'],[4,5,'#dc2626'],[5,5,'#dc2626'],[6,5,'#dc2626'],[7,5,'#dc2626'],[8,5,'#dc2626'],
        [2,6,'#7f1d1d'],[3,6,'#dc2626'],[4,6,'#dc2626'],[5,6,'#dc2626'],[6,6,'#dc2626'],[7,6,'#dc2626'],[8,6,'#dc2626'],[9,6,'#7f1d1d'],
        [2,7,'#7f1d1d'],[3,7,'#dc2626'],[4,7,'#dc2626'],[5,7,'#dc2626'],[6,7,'#dc2626'],[7,7,'#dc2626'],[8,7,'#dc2626'],[9,7,'#7f1d1d'],
        [4,8,'#7f1d1d'],[5,8,'#7f1d1d'],[6,8,'#7f1d1d'],[7,8,'#7f1d1d'],
        [4,9,'#7f1d1d'],[5,9,'#991b1b'],[6,9,'#991b1b'],[7,9,'#7f1d1d'],
        [3,10,'#7f1d1d'],[4,10,'#7f1d1d'],[7,10,'#7f1d1d'],[8,10,'#7f1d1d'],
        [3,11,'#450a0a'],[4,11,'#450a0a'],[7,11,'#450a0a'],[8,11,'#450a0a'],
      ],
      [
        [5,0,'#fbbf24'],[6,0,'#fbbf24'],[7,0,'#fbbf24'],
        [4,1,'#f59e0b'],[5,1,'#fbbf24'],[6,1,'#fbbf24'],[7,1,'#fbbf24'],[8,1,'#f59e0b'],
        [4,2,'#f5c5a0'],[5,2,'#f5c5a0'],[6,2,'#f5c5a0'],[7,2,'#f5c5a0'],
        [4,3,'#1a1a2a'],[5,3,'#f5c5a0'],[6,3,'#f5c5a0'],[7,3,'#1a1a2a'],
        [4,4,'#f5c5a0'],[5,4,'#f5c5a0'],[6,4,'#f5c5a0'],[7,4,'#f5c5a0'],
        [3,5,'#dc2626'],[4,5,'#dc2626'],[5,5,'#dc2626'],[6,5,'#dc2626'],[7,5,'#dc2626'],[8,5,'#dc2626'],
        [3,6,'#7f1d1d'],[4,6,'#dc2626'],[5,6,'#dc2626'],[6,6,'#dc2626'],[7,6,'#dc2626'],[8,6,'#dc2626'],[9,6,'#7f1d1d'],
        [2,7,'#7f1d1d'],[3,7,'#dc2626'],[4,7,'#dc2626'],[5,7,'#dc2626'],[6,7,'#dc2626'],[7,7,'#dc2626'],[8,7,'#dc2626'],[9,7,'#7f1d1d'],
        [4,8,'#7f1d1d'],[5,8,'#7f1d1d'],[6,8,'#7f1d1d'],[7,8,'#7f1d1d'],
        [5,9,'#7f1d1d'],[6,9,'#991b1b'],[7,9,'#991b1b'],[8,9,'#7f1d1d'],
        [5,10,'#7f1d1d'],[6,10,'#7f1d1d'],[7,10,'#7f1d1d'],[8,10,'#7f1d1d'],
        [3,10,'#450a0a'],[4,10,'#450a0a'],[3,11,'#450a0a'],[4,11,'#450a0a'],
        [7,11,'#450a0a'],[8,11,'#450a0a'],
      ],
    ],
    w: 12, h: 14,
  },
};

// Render a frame as a CSS box-shadow string
function buildShadow(pixels, scale) {
  return pixels.map(([col, row, color]) =>
    `${col * scale}px ${row * scale}px 0 ${color}`
  ).join(', ');
}

// ── Animated pixel particle effect ───────────────────────────────────────────
export function PixelParticles({ count = 8, color = '#818cf8' }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i}
          className="absolute w-1 h-1 rounded-none"
          style={{
            background: color,
            left: `${10 + (i * 13) % 80}%`,
            top: `${5 + (i * 17) % 90}%`,
            animation: `pixelFloat ${1.5 + (i * 0.3) % 2}s ${(i * 0.2) % 1.5}s ease-in-out infinite alternate`,
            opacity: 0.6 + (i % 3) * 0.13,
            imageRendering: 'pixelated',
          }}
        />
      ))}
      <style>{`
        @keyframes pixelFloat {
          from { transform: translateY(0px) scale(1); }
          to   { transform: translateY(-8px) scale(1.5); }
        }
      `}</style>
    </div>
  );
}

// ── Main sprite component ─────────────────────────────────────────────────────
export default function PixelSprite({ type = 'warrior', scale = SCALE, fps = 4, className = '' }) {
  const sprite = SPRITES[type] || SPRITES.warrior;
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (sprite.frames.length < 2) return;
    const id = setInterval(() => setFrame(f => (f + 1) % sprite.frames.length), 1000 / fps);
    return () => clearInterval(id);
  }, [type, fps, sprite.frames.length]);

  const shadow = buildShadow(sprite.frames[frame], scale);
  const w = sprite.w * scale;
  const h = sprite.h * scale;

  return (
    <div className={`inline-block relative ${className}`} style={{ width: w, height: h }}>
      {/* The single 1×1 source pixel that gets box-shadow'd into the full sprite */}
      <div style={{
        width: scale,
        height: scale,
        boxShadow: shadow,
        imageRendering: 'pixelated',
        position: 'absolute',
        top: 0, left: 0,
      }} />
    </div>
  );
}

// ── Class selector grid used in profile / auth ────────────────────────────────
const CLASS_META = {
  warrior: { label: 'Warrior',  desc: 'Melee fighter, balanced stats',     color: 'border-indigo-600' },
  mage:    { label: 'Mage',     desc: 'Arcane power, max learning points',  color: 'border-purple-600' },
  archer:  { label: 'Archer',   desc: 'Precision strikes, fast learner',    color: 'border-green-600' },
};

export function ClassSelector({ selected, onChange }) {
  return (
    <div className="flex gap-3 flex-wrap justify-center">
      {Object.entries(CLASS_META).map(([cls, meta]) => (
        <button key={cls} onClick={() => onChange(cls)}
          className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all hover:scale-105 ${selected === cls ? meta.color + ' bg-navy-700' : 'border-navy-500 bg-navy-800 hover:border-navy-400'}`}>
          <PixelSprite type={cls} scale={3} fps={selected === cls ? 4 : 0} />
          <div className="text-center">
            <div className="text-xs font-bold text-white">{meta.label}</div>
            <div className="text-xs text-gray-400 max-w-[80px] leading-tight">{meta.desc}</div>
          </div>
        </button>
      ))}
    </div>
  );
}
