import React, { useState, useEffect } from 'react';
import { X, Play, Crown } from 'lucide-react';
import api from '../../services/api';

const AD_MESSAGES = [
  { title: '☕ FuelYourBrain Pro', body: 'Stay sharp, stay focused. Premium productivity for coders.', color: 'from-amber-600 to-orange-500' },
  { title: '🚀 DevLaunch Platform', body: 'Deploy your projects in seconds. Used by 50,000+ developers.', color: 'from-blue-600 to-cyan-500' },
  { title: '🎯 CodeInterview.ai', body: 'Ace your FAANG interview. Mock interviews with AI feedback.', color: 'from-purple-600 to-pink-500' },
  { title: '📚 TechBooks Online', body: '5000+ tech books for ₹199/month. Learn from the best authors.', color: 'from-green-600 to-emerald-500' },
];

export default function AdModal({ adType, onComplete, onClose }) {
  const [countdown, setCountdown] = useState(5);
  const [canSkip, setCanSkip] = useState(false);
  const [ad] = useState(() => AD_MESSAGES[Math.floor(Math.random() * AD_MESSAGES.length)]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) { clearInterval(timer); setCanSkip(true); return 0; }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleComplete = () => {
    api.post('/progress/record-ad', { adType }).catch(console.error);
    onComplete();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Ad skip header */}
        <div className="flex items-center justify-between text-xs text-gray-400 mb-2 px-1">
          <span>Advertisement — supports free access</span>
          <span className={canSkip ? 'text-green-400' : 'text-gray-500'}>
            {canSkip ? 'You can skip now' : `Skip in ${countdown}s`}
          </span>
        </div>

        {/* Ad card */}
        <div className={`rounded-2xl bg-gradient-to-br ${ad.color} p-6 text-white mb-3`}>
          <h3 className="text-2xl font-bold mb-2">{ad.title}</h3>
          <p className="text-white/90 mb-6">{ad.body}</p>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition-colors">
              <Play className="w-4 h-4" /> Learn More
            </button>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={handleComplete} disabled={!canSkip}
            className={`flex-1 py-3 rounded-xl font-bold transition-all ${canSkip
              ? 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer'
              : 'bg-navy-700 text-gray-600 cursor-not-allowed'
            }`}>
            {canSkip ? 'Continue Mission →' : `Wait ${countdown}s...`}
          </button>
          <button onClick={() => window.location.href = '/profile?tab=subscribe'}
            className="flex items-center gap-1 px-4 py-3 bg-yellow-600 hover:bg-yellow-500 text-black font-bold rounded-xl text-sm transition-colors">
            <Crown className="w-4 h-4" /> ₹99
          </button>
        </div>
      </div>
    </div>
  );
}
