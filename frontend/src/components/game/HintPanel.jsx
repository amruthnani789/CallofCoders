import React, { useState } from 'react';
import { Lightbulb, Lock, Star, ChevronDown } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function HintPanel({ hints, challengeId, isQuest, learningPoints, onPointsUpdate }) {
  const [unlockedHints, setUnlockedHints] = useState({});
  const [loading, setLoading] = useState(null);
  const [expanded, setExpanded] = useState(false);

  const unlockHint = async (hint, idx) => {
    if (loading) return;
    if (learningPoints < hint.cost) {
      toast.error(`Need ${hint.cost} LP. You have ${learningPoints} LP.`);
      return;
    }

    setLoading(idx);
    try {
      const { data } = await api.post('/progress/unlock-hint', {
        challengeId, hintIndex: idx, isQuest
      });
      setUnlockedHints(h => ({ ...h, [idx]: data.hint }));
      onPointsUpdate(data.remaining_points);
      toast.success(`Hint unlocked! -${hint.cost} LP`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to unlock hint');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="border border-navy-500 rounded-xl overflow-hidden">
      <button onClick={() => setExpanded(v => !v)}
        className="w-full flex items-center justify-between px-4 py-3 bg-navy-700 hover:bg-navy-600 transition-colors">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-yellow-400" />
          <span className="text-sm font-bold text-white">Intel (Hints)</span>
          <span className="text-xs text-gray-400">— costs LP</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs flex items-center gap-1 text-yellow-400">
            <Star className="w-3 h-3" />{learningPoints} LP
          </span>
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {expanded && (
        <div className="p-3 space-y-2">
          {hints.map((hint, idx) => {
            const isUnlocked = !!unlockedHints[idx];
            const canAfford = learningPoints >= hint.cost;

            return (
              <div key={idx} className={`rounded-lg border p-3 transition-all ${isUnlocked
                ? 'border-yellow-800 bg-yellow-950/20'
                : 'border-navy-500 bg-navy-800'
              }`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2 flex-1">
                    {isUnlocked
                      ? <Lightbulb className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                      : <Lock className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />}
                    <div className="flex-1">
                      <div className="text-xs text-gray-400 mb-0.5">HINT {idx + 1}</div>
                      {isUnlocked
                        ? <p className="text-sm text-yellow-100">{unlockedHints[idx]}</p>
                        : <p className="text-sm text-gray-500">Locked — purchase to reveal</p>}
                    </div>
                  </div>

                  {!isUnlocked && (
                    <button onClick={() => unlockHint(hint, idx)}
                      disabled={!canAfford || loading === idx}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold flex-shrink-0 transition-all ${
                        canAfford
                          ? 'bg-yellow-600 hover:bg-yellow-500 text-black cursor-pointer'
                          : 'bg-navy-600 text-gray-500 cursor-not-allowed'
                      }`}>
                      <Star className="w-3 h-3" />
                      {loading === idx ? '...' : `${hint.cost} LP`}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
