import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Crosshair, Zap, Shield, Target, ChevronRight, BookOpen, MessageSquare, Star, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const TYPEWRITER_TEXTS = [
  'print("Hello, Recruit.")',
  'console.log("Deploy the code.");',
  'while True: keep_learning()',
  'def victory(): return "earned"',
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [typed, setTyped] = useState('');
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const text = TYPEWRITER_TEXTS[textIdx];
    const speed = deleting ? 35 : 75;
    const timer = setTimeout(() => {
      if (!deleting && charIdx < text.length) {
        setTyped(t => t + text[charIdx]);
        setCharIdx(i => i + 1);
      } else if (!deleting && charIdx === text.length) {
        setTimeout(() => setDeleting(true), 1600);
      } else if (deleting && charIdx > 0) {
        setTyped(t => t.slice(0, -1));
        setCharIdx(i => i - 1);
      } else {
        setDeleting(false);
        setTextIdx(i => (i + 1) % TYPEWRITER_TEXTS.length);
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, textIdx]);

  const features = [
    { icon: BookOpen, color: 'text-cyan-400', bg: 'bg-cyan-900/20 border-cyan-800/40', title: 'Train First', desc: '5 interactive lessons per stage — run real code, see real output before any challenge.' },
    { icon: Target,   color: 'text-red-400',  bg: 'bg-red-900/20 border-red-800/40',   title: 'Battle Tested', desc: 'LeetCode-style challenges from easy to expert. No hand-holding. No multiple choice.' },
    { icon: Zap,      color: 'text-yellow-400', bg: 'bg-yellow-900/20 border-yellow-800/40', title: 'Earn & Spend LP', desc: 'Complete quests for Learning Points. Spend them on hints when you are genuinely stuck.' },
    { icon: Star,     color: 'text-orange-400', bg: 'bg-orange-900/20 border-orange-800/40', title: 'Side Quests', desc: '10 extra challenges per stage in rising difficulty. Optional, but worth doing.' },
    { icon: Shield,   color: 'text-green-400',  bg: 'bg-green-900/20 border-green-800/40',   title: 'GitHub Portfolio', desc: 'Intermediate solutions auto-deploy as a live GitHub Pages portfolio.' },
    { icon: MessageSquare, color: 'text-purple-400', bg: 'bg-purple-900/20 border-purple-800/40', title: 'War Room Forum', desc: 'Stuck? Ask the community. Answer others to build reputation.' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100" />

      {/* Radial glow blobs */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-indigo-950/60 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-950/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-4xl w-full">
        {/* Logo */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-700/50 flex items-center justify-center glow-indigo">
              <Crosshair className="w-7 h-7 text-indigo-400 animate-spin-slow" />
            </div>
          </div>
          <div className="text-left">
            <h1 className="font-game text-xl sm:text-2xl text-white tracking-wider leading-tight">
              CALL OF<br />
              <span className="text-indigo-400">CODERS</span>
            </h1>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
          Learn to code by <span className="text-indigo-400">actually coding.</span>
        </p>
        <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8">
          No slides. No quizzes. Train with interactive lessons, then prove it in real challenges.
        </p>

        {/* Terminal typewriter */}
        <div className="bg-navy-800/80 border border-navy-600 rounded-2xl p-4 mb-10 text-left max-w-md mx-auto shadow-inner shadow-black/30">
          <div className="flex items-center gap-1.5 mb-3">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            <span className="ml-2 text-xs text-gray-500">terminal</span>
          </div>
          <p className="text-sm font-mono">
            <span className="text-indigo-400">recruit@coc:~$ </span>
            <span className="text-green-300">{typed}</span>
            <span className="text-white animate-pulse">▍</span>
          </p>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-14">
          {user ? (
            <button onClick={() => navigate('/dashboard')}
              className="btn-primary text-base py-3.5 px-8 flex items-center gap-2 justify-center group shadow-glow-indigo">
              <LayoutDashboard className="w-4 h-4" />
              Back to Dashboard
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          ) : (
            <>
              <button onClick={() => navigate('/auth?mode=register')}
                className="btn-primary text-base py-3.5 px-8 flex items-center gap-2 justify-center group shadow-glow-indigo">
                <Crosshair className="w-4 h-4" />
                Start Training — Free
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button onClick={() => navigate('/auth?mode=login')}
                className="btn-ghost text-base py-3.5 px-8">
                Sign In
              </button>
            </>
          )}
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
          {features.map(({ icon: Icon, color, bg, title, desc }) => (
            <div key={title} className={`rounded-2xl border p-4 text-left ${bg} transition-all hover:-translate-y-0.5 hover:shadow-lg`}>
              <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center mb-3 border`} style={{}}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              <h3 className="font-bold text-white text-sm mb-1">{title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Course path preview */}
        <div className="bg-navy-800/60 border border-navy-600 rounded-2xl p-5 mb-8 text-left">
          <p className="font-game text-xs text-indigo-400 mb-4 tracking-wider">MISSION PATH</p>
          <div className="flex flex-wrap gap-2">
            {[
              ['01', 'Variables & I/O',    'Recruit'],
              ['02', 'Loops & Control',    'Corporal'],
              ['03', 'Lists & Dicts',      'Sergeant'],
              ['04', 'Functions',          'Lieutenant'],
              ['05', 'OOP',                'Captain'],
              ['06', 'File & Error I/O',   'Major'],
            ].map(([n, title, rank]) => (
              <div key={n} className="flex items-center gap-2 bg-navy-700/60 border border-navy-600 rounded-lg px-3 py-2 text-xs">
                <span className="font-game text-indigo-500 text-[10px]">{n}</span>
                <span className="text-white">{title}</span>
                <span className="text-gray-500">·</span>
                <span className="text-indigo-400">{rank}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Language badges */}
        <div className="flex items-center justify-center gap-3 mb-5">
          {[
            { name: 'Python',     icon: '🐍', color: 'text-blue-400   border-blue-800/60   bg-blue-950/20'   },
            { name: 'JavaScript', icon: '⚡', color: 'text-yellow-400 border-yellow-800/60 bg-yellow-950/20' },
            { name: 'TypeScript', icon: '🔷', color: 'text-cyan-400   border-cyan-800/60   bg-cyan-950/20'   },
          ].map(({ name, icon, color }) => (
            <div key={name} className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl border ${color}`}>
              <span>{icon}</span><span className="font-medium">{name}</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-600">
          Free 14-day trial with ads&nbsp;&nbsp;·&nbsp;&nbsp;₹99/month for ad-free
        </p>
      </div>
    </div>
  );
}
