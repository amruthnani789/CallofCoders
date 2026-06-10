import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { Users, MessageSquare, Code, Trophy, Eye, Zap, Crown, UserCheck, TrendingUp } from 'lucide-react';
import PixelSprite from '../../components/game/PixelSprite';
import { XPBar } from '../../components/game/PixelEffects';

function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <div className="bg-navy-800 border border-navy-600 rounded-2xl p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-gray-400 mb-1">{label}</p>
          <p className={`text-2xl font-bold ${color}`}>{value ?? '—'}</p>
          {sub && <p className="text-xs text-gray-500 mt-0.5">{sub}</p>}
        </div>
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center bg-navy-700`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/admin/stats').then(r => setStats(r.data)).catch(console.error);
  }, []);

  if (!stats) return <div className="text-indigo-400 animate-pulse text-sm">Loading stats...</div>;

  const passRate = stats.totalSubmissions
    ? Math.round((stats.passedSubmissions / stats.totalSubmissions) * 100) : 0;

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="font-game text-sm text-red-400">COMMAND CENTER</span>
        </h1>
        <p className="text-gray-400 text-sm mt-0.5">Server overview</p>
      </div>

      {/* Stat grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Users}       label="Total Users"    value={stats.totalUsers}     color="text-indigo-400" sub={`${stats.activeToday} active today`} />
        <StatCard icon={Crown}       label="Premium"        value={stats.premiumUsers}   color="text-yellow-400" sub={`${stats.trialUsers} on trial`} />
        <StatCard icon={UserCheck}   label="Banned"         value={stats.bannedUsers}    color="text-red-400" />
        <StatCard icon={MessageSquare} label="Forum Posts" value={stats.totalPosts}     color="text-purple-400" sub={`${stats.totalReplies} replies`} />
        <StatCard icon={Code}        label="Submissions"    value={stats.totalSubmissions} color="text-green-400" />
        <StatCard icon={TrendingUp}  label="Pass Rate"      value={`${passRate}%`}       color="text-cyan-400" sub={`${stats.passedSubmissions} passed`} />
        <StatCard icon={Eye}         label="Ad Views"       value={stats.adViews}        color="text-orange-400" />
        <StatCard icon={Zap}         label="Active Today"   value={stats.activeToday}    color="text-blue-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top users leaderboard */}
        <div className="bg-navy-800 border border-navy-600 rounded-2xl p-4">
          <h2 className="font-game text-xs text-yellow-400 mb-4" style={{ fontSize: '9px' }}>TOP CODERS BY XP</h2>
          <div className="space-y-3">
            {stats.topUsers.map((u, i) => (
              <div key={u.id} className="flex items-center gap-3">
                <span className="font-game text-gray-500 w-4 text-right text-xs">{i + 1}</span>
                <div className="flex-shrink-0">
                  <PixelSprite type={u.avatar_class || 'warrior'} scale={2} fps={0} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium text-white truncate">{u.username}</span>
                    {u.subscription_status === 'premium' && (
                      <Crown className="w-3 h-3 text-yellow-400 flex-shrink-0" />
                    )}
                  </div>
                  <XPBar xp={u.xp} level={u.level} />
                </div>
                <span className="text-xs text-purple-400 flex-shrink-0">{u.xp} XP</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent signups */}
        <div className="bg-navy-800 border border-navy-600 rounded-2xl p-4">
          <h2 className="font-game text-xs text-cyan-400 mb-4" style={{ fontSize: '9px' }}>RECENT RECRUITS</h2>
          <div className="space-y-2">
            {stats.recentUsers.map(u => (
              <div key={u.id} className="flex items-center justify-between gap-3 py-1.5 border-b border-navy-700 last:border-0">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white truncate">{u.username}</div>
                  <div className="text-xs text-gray-500 truncate">{u.email}</div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`text-xs px-1.5 py-0.5 rounded ${u.subscription_status === 'premium' ? 'bg-yellow-900/30 text-yellow-400 border border-yellow-800/40' : 'bg-navy-700 text-gray-400'}`}>
                    {u.subscription_status}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(u.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
