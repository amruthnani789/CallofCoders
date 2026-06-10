import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Lock, CheckCircle, Star, Trophy, Zap, Flame, Sword, Target, BookOpen, AlertTriangle, Info, CheckCircle2, Megaphone } from 'lucide-react';
import AdModal from '../components/game/AdModal';
import PixelSprite, { PixelParticles } from '../components/game/PixelSprite';
import { XPBar, IdleBreath } from '../components/game/PixelEffects';
import { countLessonsDone, areAllLessonsDone } from '../services/lessonProgress';

const DIFFICULTY_COLORS = {
  Recruit:    'text-green-400 border-green-800/60',
  Corporal:   'text-blue-400 border-blue-800/60',
  Sergeant:   'text-yellow-400 border-yellow-800/60',
  Lieutenant: 'text-orange-400 border-orange-800/60',
  Captain:    'text-red-400 border-red-800/60',
  Major:      'text-purple-400 border-purple-800/60',
};

const ANN_STYLES = {
  info:    { icon: Info,          color: 'border-blue-700/60  bg-blue-950/30  text-blue-300' },
  success: { icon: CheckCircle2,  color: 'border-green-700/60 bg-green-950/30 text-green-300' },
  warning: { icon: AlertTriangle, color: 'border-yellow-700/60 bg-yellow-950/30 text-yellow-300' },
  urgent:  { icon: Megaphone,     color: 'border-red-700/60   bg-red-950/30   text-red-300' },
};

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stages, setStages] = useState([]);
  const [showAd, setShowAd] = useState(false);
  const [pendingNav, setPendingNav] = useState(null);
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    api.get('/progress/curriculum').then(r => setStages(r.data.stages));
    // Poll announcements (public endpoint exposed through admin)
    api.get('/admin/announcements').then(r => setAnnouncements(r.data.announcements)).catch(() => {});
  }, []);

  const handleStageClick = (stage) => {
    if (!stage.unlocked) return;
    if (user?.subscription_status !== 'premium') {
      setPendingNav(`/stage/${stage.id}`);
      setShowAd(true);
    } else {
      navigate(`/stage/${stage.id}`);
    }
  };

  const xpInLevel = (user?.xp || 0) % 200;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Announcements */}
      {announcements.map(ann => {
        const s = ANN_STYLES[ann.type] || ANN_STYLES.info;
        return (
          <div key={ann.id} className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 mb-4 text-sm ${s.color}`}>
            <s.icon className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <p>{ann.message}</p>
          </div>
        );
      })}

      {/* Hero card */}
      <div className="rounded-2xl bg-gradient-to-br from-navy-800 via-navy-800 to-navy-700 border border-indigo-900/50 p-5 mb-6 relative overflow-hidden shadow-xl shadow-indigo-950/30">
        <PixelParticles count={10} color="#818cf8" />

        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Animated sprite */}
            <IdleBreath>
              <PixelSprite type={user?.avatar_class || 'warrior'} scale={4} fps={3} />
            </IdleBreath>
            <div>
              <div className="font-game text-xs text-indigo-400 mb-0.5" style={{ fontSize: '8px' }}>
                {user?.subscription_status === 'premium' ? '⭐ PREMIUM MEMBER' : 'RECRUIT'}
              </div>
              <h1 className="text-xl font-bold text-white">{user?.username}</h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="font-game text-indigo-400" style={{ fontSize: '8px' }}>LV.{user?.level}</span>
                {user?.subscription_status === 'premium' && (
                  <span className="text-xs text-yellow-400 bg-yellow-900/30 border border-yellow-800/40 px-1.5 py-0.5 rounded-full font-bold">PRO</span>
                )}
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-3">
            {[
              { icon: Star,   value: user?.learning_points || 0, label: 'LP',     color: 'text-yellow-400' },
              { icon: Zap,    value: user?.xp || 0,              label: 'XP',     color: 'text-purple-400' },
              { icon: Flame,  value: user?.streak || 0,          label: 'streak', color: 'text-orange-400' },
            ].map(({ icon: Icon, value, label, color }) => (
              <div key={label} className="flex items-center gap-1.5 bg-navy-700/80 border border-navy-600/60 px-3 py-1.5 rounded-xl text-sm">
                <Icon className={`w-3.5 h-3.5 ${color}`} />
                <span className={`font-bold ${color}`}>{value}</span>
                <span className="text-gray-500 text-xs">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Active course + change link */}
        {(() => {
          const COURSE_ICONS = { 'python-fundamentals': '🐍', 'javascript-fundamentals': '⚡', 'typescript-fundamentals': '🔷', 'data-structures': '🗂️', 'algorithms': '⚔️', 'web-development': '🌐' };
          const COURSE_NAMES = { 'python-fundamentals': 'Python', 'javascript-fundamentals': 'JavaScript', 'typescript-fundamentals': 'TypeScript', 'data-structures': 'Data Structures', 'algorithms': 'Algorithms', 'web-development': 'Web Dev' };
          const course = user?.selected_course || 'python-fundamentals';
          return (
            <div className="flex items-center gap-3 mt-4">
              <span className="text-xs text-gray-500">Active course:</span>
              <span className="flex items-center gap-1.5 text-xs text-indigo-300 bg-indigo-950/40 border border-indigo-800/40 px-2.5 py-1 rounded-full">
                {COURSE_ICONS[course]} {COURSE_NAMES[course] || course}
              </span>
              <button onClick={() => navigate('/courses')}
                className="text-xs text-indigo-400 hover:text-indigo-300 underline transition-colors">
                Change course
              </button>
            </div>
          );
        })()}

        {/* XP bar */}
        <div className="mt-3">
          <XPBar xp={user?.xp || 0} level={user?.level || 1} />
        </div>
      </div>

      {/* Mission Map */}
      <h2 className="font-game text-xs text-indigo-400 mb-4 flex items-center gap-2" style={{ fontSize: '9px' }}>
        <Target className="w-4 h-4" /> MISSION MAP
      </h2>

      <div className="space-y-3">
        {stages.map((stage, idx) => {
          const isCompleted  = stage.challenge.progress?.status === 'completed';
          const completedQ   = stage.sideQuests.filter(sq => sq.progress?.status === 'completed').length;
          const totalLessons = stage.lessons?.length || 0;
          const doneLessons  = countLessonsDone(stage.id);
          const allLessons   = areAllLessonsDone(stage.id, totalLessons);

          return (
            <div key={stage.id}
              onClick={() => handleStageClick(stage)}
              className={`rounded-2xl border transition-all duration-200 group
                ${stage.unlocked
                  ? 'cursor-pointer hover:border-indigo-600/60 hover:shadow-xl hover:shadow-indigo-950/30 hover:-translate-y-0.5'
                  : 'opacity-40 cursor-not-allowed'
                }
                ${isCompleted
                  ? 'border-green-800/50 bg-green-950/10'
                  : 'border-navy-500/80 bg-navy-800/60'
                }`}
            >
              <div className="p-4 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <div className="mt-0.5 flex-shrink-0">
                    {!stage.unlocked
                      ? <Lock className="w-5 h-5 text-gray-600" />
                      : isCompleted
                        ? <CheckCircle className="w-5 h-5 text-green-400" />
                        : <Sword className="w-5 h-5 text-indigo-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-game text-gray-500" style={{ fontSize: '8px' }}>STAGE {String(idx+1).padStart(2,'0')}</span>
                      <span className={`text-xs border px-2 py-0.5 rounded-full ${DIFFICULTY_COLORS[stage.difficulty] || 'text-gray-400 border-gray-700'}`}>
                        {stage.difficulty}
                      </span>
                      {isCompleted && <span className="text-xs bg-green-900/40 text-green-400 px-2 py-0.5 rounded-full">CLEARED</span>}
                    </div>
                    <h3 className="font-bold text-white text-base">{stage.title}</h3>
                    <p className="text-gray-400 text-xs mt-1 line-clamp-1">{stage.description}</p>

                    {/* Mini progress row */}
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                      {totalLessons > 0 && (
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3 h-3" />
                          <span className={allLessons ? 'text-cyan-400' : ''}>{doneLessons}/{totalLessons}</span>
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Trophy className="w-3 h-3" />
                        <span className={completedQ === stage.sideQuests.length ? 'text-yellow-400' : ''}>
                          {completedQ}/{stage.sideQuests.length}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <div className="text-lg font-bold text-indigo-400">+{stage.xpReward}</div>
                  <div className="text-xs text-gray-500">XP</div>
                  {!stage.unlocked && <div className="text-xs text-gray-600 mt-1">Req.Lv{stage.requiredLevel}</div>}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Subscribe banner */}
      {user?.subscription_status !== 'premium' && (
        <div className="mt-6 rounded-2xl border border-yellow-800/50 bg-gradient-to-r from-yellow-950/30 to-orange-950/20 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-bold text-yellow-400">Go Ad-Free</p>
            <p className="text-xs text-gray-400 mt-0.5">Remove all ads, support the game, keep your streak going.</p>
          </div>
          <button className="flex-shrink-0 px-5 py-2.5 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-xl text-sm transition-colors">
            Subscribe ₹99/mo
          </button>
        </div>
      )}

      {showAd && (
        <AdModal adType="stage_start" onComplete={() => {
          setShowAd(false);
          if (pendingNav) { navigate(pendingNav); setPendingNav(null); }
        }} onClose={() => { setShowAd(false); setPendingNav(null); }} />
      )}
    </div>
  );
}
