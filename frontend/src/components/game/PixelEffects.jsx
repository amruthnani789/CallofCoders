import React, { useEffect, useState, useRef } from 'react';

// ── Floating damage/reward numbers ───────────────────────────────────────────
export function FloatText({ text, color = '#818cf8', onDone }) {
  const [y, setY] = useState(0);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    let frame = 0;
    const id = setInterval(() => {
      frame++;
      setY(frame * 2);
      if (frame > 20) setOpacity(o => Math.max(0, o - 0.08));
      if (frame > 35) { clearInterval(id); onDone?.(); }
    }, 30);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="pointer-events-none absolute left-1/2 font-game text-xs select-none z-50"
      style={{ color, opacity, transform: `translate(-50%, ${-y}px)`, textShadow: `0 0 6px ${color}`, imageRendering: 'pixelated' }}>
      {text}
    </div>
  );
}

// ── Pixel explosion burst ─────────────────────────────────────────────────────
export function PixelBurst({ active, color = '#818cf8', count = 16 }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!active) return;
    const p = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const speed = 1 + Math.random() * 3;
      return { id: i, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, x: 0, y: 0, opacity: 1, size: 2 + Math.floor(Math.random() * 3) };
    });
    setParticles(p);

    let frame = 0;
    const id = setInterval(() => {
      frame++;
      setParticles(prev => prev.map(p => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        vy: p.vy + 0.15,
        opacity: Math.max(0, p.opacity - 0.04),
      })).filter(p => p.opacity > 0));
      if (frame > 40) { clearInterval(id); setParticles([]); }
    }, 16);
    return () => clearInterval(id);
  }, [active]);

  if (!particles.length) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-visible z-40">
      {particles.map(p => (
        <div key={p.id} className="absolute rounded-none"
          style={{
            width: p.size, height: p.size,
            background: color,
            left: `calc(50% + ${p.x * 4}px)`,
            top: `calc(50% + ${p.y * 4}px)`,
            opacity: p.opacity,
            imageRendering: 'pixelated',
          }} />
      ))}
    </div>
  );
}

// ── XP progress bar with pixel fill animation ─────────────────────────────────
export function XPBar({ xp, level }) {
  const xpInLevel = xp % 200;
  const pct = (xpInLevel / 200) * 100;
  const [displayPct, setDisplayPct] = useState(0);
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    const target = pct;
    let cur = displayPct;
    const id = setInterval(() => {
      cur = Math.min(target, cur + 1.5);
      setDisplayPct(cur);
      if (cur >= target) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [pct]);

  // Segment the bar into 10 pixel blocks
  const SEGMENTS = 20;
  const filledSegments = Math.floor((displayPct / 100) * SEGMENTS);

  return (
    <div className="relative">
      <div className="flex gap-0.5">
        {Array.from({ length: SEGMENTS }).map((_, i) => (
          <div key={i}
            className={`h-3 flex-1 transition-all duration-75 ${i < filledSegments
              ? 'bg-indigo-500 shadow-[0_0_4px_rgba(99,102,241,0.8)]'
              : 'bg-navy-600'
            }`}
            style={{ imageRendering: 'pixelated' }} />
        ))}
      </div>
      <div className="flex justify-between text-xs mt-0.5" style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '8px' }}>
        <span className="text-indigo-400">LV {level}</span>
        <span className="text-gray-500">{xpInLevel}/200</span>
      </div>
    </div>
  );
}

// ── Level up modal with pixel animation ──────────────────────────────────────
export function LevelUpModal({ newLevel, onDone }) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setFrame(f => f + 1), 80);
    const done = setTimeout(onDone, 3500);
    return () => { clearInterval(id); clearTimeout(done); };
  }, []);

  const stars = ['★', '☆', '✦', '✧'];
  const colors = ['#fbbf24', '#818cf8', '#4ade80', '#f87171'];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center pointer-events-none">
      <div className="relative text-center animate-bounce" style={{ animationDuration: '0.5s' }}>
        {/* Pixel star burst */}
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="absolute text-lg select-none"
            style={{
              left: '50%', top: '50%',
              color: colors[i % 4],
              transform: `translate(-50%,-50%) rotate(${i * 30}deg) translateY(${40 + (frame % 8) * 2}px)`,
              opacity: 0.8 + Math.sin(frame * 0.3 + i) * 0.2,
              fontSize: '1rem',
              fontFamily: 'monospace',
            }}>
            {stars[i % 4]}
          </div>
        ))}

        <div className="bg-navy-800 border-4 px-8 py-6 rounded-none relative"
          style={{ borderColor: frame % 4 < 2 ? '#fbbf24' : '#818cf8', imageRendering: 'pixelated' }}>
          <div className="font-game text-yellow-400 text-sm mb-1" style={{ fontSize: '10px', textShadow: '0 0 8px #fbbf24' }}>
            LEVEL UP!
          </div>
          <div className="font-game text-white text-4xl" style={{ textShadow: '0 0 20px #818cf8' }}>
            {newLevel}
          </div>
          <div className="font-game text-indigo-400 text-xs mt-1" style={{ fontSize: '8px' }}>
            NEW RANK UNLOCKED
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Idle breathing animation wrapper ─────────────────────────────────────────
export function IdleBreath({ children }) {
  return (
    <div style={{ animation: 'breathe 2s ease-in-out infinite' }}>
      {children}
      <style>{`
        @keyframes breathe {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-3px); }
        }
      `}</style>
    </div>
  );
}

// ── Screen flash on correct answer ───────────────────────────────────────────
export function SuccessFlash({ active }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (active) {
      setVisible(true);
      setTimeout(() => setVisible(false), 300);
    }
  }, [active]);
  if (!visible) return null;
  return (
    <div className="fixed inset-0 pointer-events-none z-50"
      style={{ background: 'rgba(74,222,128,0.12)', animation: 'flashIn 0.3s ease-out forwards' }}>
      <style>{`@keyframes flashIn { from { opacity:1; } to { opacity:0; } }`}</style>
    </div>
  );
}
