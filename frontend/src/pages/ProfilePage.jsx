import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { User, Star, Zap, Trophy, Github, Crown, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import PixelSprite, { ClassSelector } from '../components/game/PixelSprite';
import { IdleBreath, XPBar } from '../components/game/PixelEffects';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [progress, setProgress] = useState(null);
  const [github, setGithub] = useState({ token: '', username: '' });
  const [saving, setGithubSaving] = useState(false);
  const [selectedClass, setSelectedClass] = useState(user?.avatar_class || 'warrior');

  useEffect(() => {
    api.get('/progress/user').then(r => {
      setProgress(r.data);
    });
  }, []);

  const saveClass = async (cls) => {
    setSelectedClass(cls);
    try {
      await api.post('/progress/save-class', { avatar_class: cls });
      updateUser({ avatar_class: cls });
      toast.success(`Class changed to ${cls}!`);
    } catch { toast.error('Failed to save class'); }
  };

  const saveGithub = async () => {
    setGithubSaving(true);
    try {
      await api.post('/auth/github-token', { userId: user.id, ...github });
      updateUser({ github_username: github.username });
      toast.success('GitHub connected!');
    } catch { toast.error('Failed to save'); }
    finally { setGithubSaving(false); }
  };

  const handleSubscribe = async () => {
    try {
      const { data } = await api.post('/progress/subscribe');
      updateUser({ subscription_status: data.subscription_status });
      toast.success('Subscribed! Enjoy ad-free coding!');
    } catch { toast.error('Payment integration coming soon!'); }
  };

  const completedChallenges = progress?.progress?.filter(p => p.status === 'completed').length || 0;
  const completedQuests = progress?.sideQuests?.filter(q => q.status === 'completed').length || 0;
  const trialDaysLeft = user?.trial_start
    ? Math.max(0, 14 - Math.floor((Date.now() - new Date(user.trial_start)) / 86400000))
    : 14;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
      {/* Profile card */}
      <div className="card border-indigo-900">
        <div className="flex items-center gap-4 mb-4">
          <IdleBreath>
            <PixelSprite type={selectedClass} scale={4} fps={2} />
          </IdleBreath>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-white">{user?.username}</h1>
            <p className="text-gray-400 text-sm">{user?.email}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-indigo-400 font-game">LEVEL {user?.level}</span>
              {user?.subscription_status === 'premium' && (
                <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-full border border-yellow-500/30">PRO</span>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Learning Points', value: user?.learning_points, icon: Star, color: 'text-yellow-400' },
            { label: 'Total XP', value: user?.xp, icon: Zap, color: 'text-purple-400' },
            { label: 'Challenges', value: completedChallenges, icon: Trophy, color: 'text-green-400' },
            { label: 'Side Quests', value: completedQuests, icon: CheckCircle, color: 'text-blue-400' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-navy-700 rounded-xl p-3 text-center">
              <Icon className={`w-5 h-5 ${color} mx-auto mb-1`} />
              <div className={`text-xl font-bold ${color}`}>{value || 0}</div>
              <div className="text-xs text-gray-400">{label}</div>
            </div>
          ))}
        </div>

        {/* XP bar */}
        <div className="mt-3">
          <XPBar xp={user?.xp || 0} level={user?.level || 1} />
        </div>
      </div>

      {/* Class selector */}
      <div className="card border-indigo-900">
        <h2 className="font-bold text-white mb-3 text-sm">Choose Your Class</h2>
        <ClassSelector selected={selectedClass} onChange={saveClass} />
      </div>

      {/* Subscription */}
      <div className="card border-yellow-900">
        <div className="flex items-center gap-2 mb-3">
          <Crown className="w-5 h-5 text-yellow-400" />
          <h2 className="font-bold text-white">Subscription</h2>
        </div>

        {user?.subscription_status === 'premium' ? (
          <div className="flex items-center gap-2 text-green-400">
            <CheckCircle className="w-5 h-5" />
            <span>Active Pro — Ad-free coding!</span>
          </div>
        ) : (
          <>
            <div className="bg-navy-700 rounded-xl p-4 mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-white">Free Trial</p>
                  <p className="text-sm text-gray-400">{trialDaysLeft} days remaining</p>
                </div>
                <span className="text-xs bg-indigo-500/20 text-indigo-400 px-2 py-1 rounded-full">Active</span>
              </div>
              <div className="mt-2 h-1.5 bg-navy-600 rounded-full">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${(trialDaysLeft / 14) * 100}%` }} />
              </div>
            </div>
            <button onClick={handleSubscribe}
              className="w-full py-3 bg-gradient-to-r from-yellow-600 to-orange-500 hover:from-yellow-500 hover:to-orange-400 text-black font-bold rounded-xl transition-all">
              🚀 Subscribe for ₹99/month — Go Ad-Free
            </button>
            <p className="text-xs text-gray-500 text-center mt-2">Cancel anytime. Supports free access for others.</p>
          </>
        )}
      </div>

      {/* GitHub Integration */}
      <div className="card border-gray-700">
        <div className="flex items-center gap-2 mb-3">
          <Github className="w-5 h-5 text-white" />
          <h2 className="font-bold text-white">GitHub Portfolio</h2>
        </div>

        {user?.github_username ? (
          <div className="flex items-center gap-2 text-green-400 mb-3">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm">Connected as <strong>{user.github_username}</strong></span>
          </div>
        ) : (
          <p className="text-sm text-gray-400 mb-3">
            Connect GitHub to automatically deploy your solutions as a portfolio page after completing intermediate stages.
          </p>
        )}

        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">GitHub Username</label>
            <input type="text" value={github.username} onChange={e => setGithub(g => ({ ...g, username: e.target.value }))}
              placeholder={user?.github_username || 'your-github-username'}
              className="w-full bg-navy-800 border border-navy-500 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500 font-mono" />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Personal Access Token (repo scope)</label>
            <input type="password" value={github.token} onChange={e => setGithub(g => ({ ...g, token: e.target.value }))}
              placeholder="ghp_xxxxxxxxxxxx"
              className="w-full bg-navy-800 border border-navy-500 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500 font-mono" />
          </div>
          <button onClick={saveGithub} disabled={saving || !github.token || !github.username}
            className="btn-primary w-full py-2 disabled:opacity-50">
            {saving ? 'Connecting...' : 'Connect GitHub'}
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-2">
          Token is stored locally. Generate one at GitHub → Settings → Developer Settings → Personal Access Tokens.
        </p>
      </div>
    </div>
  );
}
