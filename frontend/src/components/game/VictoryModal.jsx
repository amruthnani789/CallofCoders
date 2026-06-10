import React, { useEffect, useState } from 'react';
import Confetti from 'react-confetti';
import { Trophy, Star, Zap, ArrowRight, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import PixelSprite from './PixelSprite';
import { PixelBurst, FloatText, LevelUpModal } from './PixelEffects';

export default function VictoryModal({ challengeTitle, lpEarned, xpEarned, levelUp, githubUrl, onClose, backUrl }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [burst, setBurst] = useState(false);
  const [showFloat, setShowFloat] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);

  useEffect(() => {
    setBurst(true);
    setTimeout(() => setShowFloat(true), 400);
    if (levelUp) setTimeout(() => setShowLevelUp(true), 1200);
    const t = setTimeout(onClose, 18000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center px-4">
        <Confetti recycle={false} numberOfPieces={280} colors={['#818cf8', '#a78bfa', '#4ade80', '#fbbf24', '#67e8f9']} />

        <div className="bg-navy-800 border-2 border-indigo-700 rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl shadow-indigo-900/60 relative overflow-hidden">
          <PixelBurst active={burst} color="#818cf8" count={20} />

          {/* Animated sprite */}
          <div className="flex justify-center mb-4 relative">
            {showFloat && (
              <FloatText text={`+${lpEarned} LP`} color="#fbbf24" onDone={() => setShowFloat(false)} />
            )}
            <div style={{ animation: 'celebrateBounce 0.5s ease-in-out infinite alternate' }}>
              <PixelSprite type={user?.avatar_class || 'warrior'} scale={4} fps={6} />
            </div>
          </div>
          <style>{`@keyframes celebrateBounce { from { transform: translateY(0); } to { transform: translateY(-6px); } }`}</style>

          <h2 className="font-game text-indigo-400 mb-1" style={{ fontSize: '10px', textShadow: '0 0 12px #818cf8' }}>
            MISSION COMPLETE
          </h2>
          <h3 className="text-lg font-bold text-white mb-5">{challengeTitle}</h3>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="bg-navy-700 rounded-xl p-3 border border-yellow-900/30">
              <Star className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
              <div className="text-2xl font-bold text-yellow-400">+{lpEarned}</div>
              <div className="text-xs text-gray-400">Learning Points</div>
            </div>
            <div className="bg-navy-700 rounded-xl p-3 border border-purple-900/30">
              <Zap className="w-5 h-5 text-purple-400 mx-auto mb-1" />
              <div className="text-2xl font-bold text-purple-400">+{xpEarned}</div>
              <div className="text-xs text-gray-400">XP Earned</div>
            </div>
          </div>

          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noreferrer"
              className="block text-xs text-indigo-400 hover:text-indigo-300 mb-4 underline">
              📦 Deployed to GitHub Pages →
            </a>
          )}

          <div className="flex gap-3">
            <button onClick={() => { onClose(); navigate('/dashboard'); }}
              className="flex-1 flex items-center justify-center gap-2 btn-ghost py-3 text-sm">
              <Home className="w-4 h-4" /> Dashboard
            </button>
            <button onClick={onClose}
              className="flex-1 flex items-center justify-center gap-2 btn-primary py-3 text-sm">
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {showLevelUp && <LevelUpModal newLevel={levelUp} onDone={() => setShowLevelUp(false)} />}
    </>
  );
}
