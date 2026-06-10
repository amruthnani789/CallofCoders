import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { getLessonsDone, areAllLessonsDone, countLessonsDone } from '../services/lessonProgress';
import {
  Target, Sword, Zap, CheckCircle, Lock, ChevronRight,
  ArrowLeft, Star, BookOpen, PlayCircle, AlertTriangle
} from 'lucide-react';

const QUEST_DIFFICULTY = {
  easy:   'text-green-400 border-green-800 bg-green-950/20',
  medium: 'text-yellow-400 border-yellow-800 bg-yellow-950/20',
  hard:   'text-red-400 border-red-800 bg-red-950/20',
  expert: 'text-purple-400 border-purple-800 bg-purple-950/20',
};

export default function StagePage() {
  const { stageId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stage, setStage] = useState(null);
  const [lessonsDone, setLessonsDone] = useState({});

  useEffect(() => {
    api.get('/progress/curriculum').then(r => {
      const s = r.data.stages.find(s => s.id === stageId);
      setStage(s);
      setLessonsDone(getLessonsDone(stageId));
    });
  }, [stageId]);

  if (!stage) return (
    <div className="min-h-screen flex items-center justify-center text-indigo-400 animate-pulse">
      Loading mission briefing...
    </div>
  );

  const lessons = stage.lessons || [];
  const totalLessons = lessons.length;
  const completedLessonsCount = countLessonsDone(stageId);
  const allLessonsDone = areAllLessonsDone(stageId, totalLessons);
  const mainDone = stage.challenge.progress?.status === 'completed';
  const completedQuests = stage.sideQuests.filter(sq => sq.progress?.status === 'completed').length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Back */}
      <button onClick={() => navigate('/dashboard')}
        className="flex items-center gap-1.5 text-gray-400 hover:text-white text-sm mb-6 transition-colors group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        Mission Map
      </button>

      {/* ── Stage header ────────────────────────────────────── */}
      <div className="rounded-2xl bg-gradient-to-br from-navy-800 to-navy-700 border border-indigo-900/60 p-5 mb-6 shadow-lg shadow-indigo-950/30">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <p className="font-game text-xs text-indigo-400 mb-1.5 tracking-wider">MISSION BRIEFING</p>
            <h1 className="text-2xl font-bold text-white mb-2">{stage.title}</h1>
            <p className="text-gray-400 text-sm leading-relaxed">{stage.description}</p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {stage.concepts.map(c => (
                <span key={c} className="text-xs bg-indigo-900/50 text-indigo-300 border border-indigo-800/60 px-2.5 py-0.5 rounded-full">
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-3xl font-bold bg-gradient-to-b from-indigo-300 to-purple-400 bg-clip-text text-transparent">
              +{stage.xpReward}
            </div>
            <div className="text-xs text-gray-500">XP on clear</div>
          </div>
        </div>

        {/* Progress bars */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div>
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Training</span>
              <span>{completedLessonsCount}/{totalLessons}</span>
            </div>
            <div className="h-1.5 bg-navy-600 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-cyan-600 to-blue-500 rounded-full transition-all duration-700"
                style={{ width: `${totalLessons ? (completedLessonsCount / totalLessons) * 100 : 0}%` }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Side Quests</span>
              <span>{completedQuests}/{stage.sideQuests.length}</span>
            </div>
            <div className="h-1.5 bg-navy-600 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-yellow-600 to-orange-500 rounded-full transition-all duration-700"
                style={{ width: `${(completedQuests / stage.sideQuests.length) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Training Modules ─────────────────────────────────── */}
      {totalLessons > 0 && (
        <div className="mb-6">
          <h2 className="font-game text-xs text-cyan-400 mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            TRAINING MODULES
            {allLessonsDone && <span className="text-xs text-green-400 font-sans normal-case">(All complete ✓)</span>}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {lessons.map((lesson, i) => {
              const done = !!(lessonsDone[String(i)]);
              // Detect if lesson has a multi-language component
              const isMultiLang = lesson.title?.toLowerCase().includes('multi-language') ||
                                  lesson.title?.toLowerCase().includes('js &') ||
                                  lesson.title?.toLowerCase().includes('typescript');
              return (
                <button key={lesson.id}
                  onClick={() => navigate(`/stage/${stageId}/lesson/${i}`)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all group hover:-translate-y-0.5 hover:shadow-md ${done
                    ? 'border-green-800/60 bg-green-950/20 hover:border-green-700 hover:shadow-green-950/30'
                    : 'border-navy-500 bg-navy-800/60 hover:border-cyan-800 hover:shadow-cyan-950/30'
                  }`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${done ? 'bg-green-800/40' : 'bg-navy-700 group-hover:bg-cyan-900/40'}`}>
                    {done
                      ? <CheckCircle className="w-4 h-4 text-green-400" />
                      : <span className="font-game text-xs text-cyan-400">{String(i + 1).padStart(2, '0')}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                      <span className="text-xs text-gray-500">{lesson.conceptTag}</span>
                      {isMultiLang && (
                        <span className="text-xs text-cyan-500 bg-cyan-950/40 border border-cyan-800/40 px-1.5 rounded-full">🔷 multi-lang</span>
                      )}
                    </div>
                    <div className={`text-sm font-medium truncate ${done ? 'text-green-300' : 'text-white'}`}>
                      {lesson.title}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-300 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Primary Challenge ─────────────────────────────────── */}
      <div className="mb-6">
        <h2 className="font-game text-xs text-red-400 mb-3 flex items-center gap-2">
          <Target className="w-4 h-4" /> PRIMARY OBJECTIVE
        </h2>
        <div
          onClick={() => navigate(`/challenge/${stage.challenge.id}?stageId=${stageId}`)}
          className={`rounded-xl border p-4 cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-lg ${mainDone
            ? 'border-green-800 bg-green-950/20 hover:shadow-green-900/20'
            : !allLessonsDone && totalLessons > 0
              ? 'border-amber-800/60 bg-amber-950/10 hover:border-amber-700 hover:shadow-amber-950/20'
              : 'border-red-900/60 bg-red-950/10 hover:border-red-700 hover:shadow-red-900/20'
          }`}>

          {/* Training warning banner */}
          {!allLessonsDone && totalLessons > 0 && !mainDone && (
            <div className="flex items-center gap-2 bg-amber-900/30 border border-amber-800/40 rounded-lg px-3 py-2 mb-3 text-xs text-amber-300">
              <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Complete training first — {completedLessonsCount}/{totalLessons} lessons done</span>
            </div>
          )}

          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 flex-1">
              <div className="mt-0.5 flex-shrink-0">
                {mainDone
                  ? <CheckCircle className="w-6 h-6 text-green-400" />
                  : <Sword className="w-6 h-6 text-red-400" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-xs border border-red-800 text-red-400 px-2 py-0.5 rounded-full">REQUIRED</span>
                  <span className="text-xs text-gray-400">{stage.challenge.difficulty}</span>
                  {mainDone && <span className="text-xs bg-green-900/50 text-green-400 px-2 py-0.5 rounded-full">CLEARED</span>}
                </div>
                <h3 className="font-bold text-white text-lg leading-tight">{stage.challenge.title}</h3>
                <p className="text-gray-400 text-sm mt-1 line-clamp-2">{stage.challenge.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="text-right">
                <div className="text-sm font-bold text-yellow-400">+{stage.challenge.points}</div>
                <div className="text-xs text-gray-400">LP</div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Side Quests ─────────────────────────────────────── */}
      <div>
        <h2 className="font-game text-xs text-yellow-400 mb-3 flex items-center gap-2">
          <Star className="w-4 h-4" />
          SIDE MISSIONS
          <span className="text-gray-500 font-sans normal-case text-xs">({completedQuests}/{stage.sideQuests.length})</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stage.sideQuests.map((quest, i) => {
            const done = quest.progress?.status === 'completed';
            const unlocked = mainDone || i < 3;
            return (
              <div key={quest.id}
                onClick={() => unlocked && navigate(`/quest/${quest.id}?stageId=${stageId}`)}
                className={`rounded-xl border p-3.5 transition-all ${unlocked
                  ? `cursor-pointer hover:-translate-y-0.5 hover:shadow-md ${done ? 'border-green-800/60 bg-green-950/10 hover:shadow-green-950/20' : 'border-navy-500 bg-navy-800/50 hover:border-indigo-700 hover:shadow-indigo-950/20'}`
                  : 'opacity-40 cursor-not-allowed border-navy-600 bg-navy-800/30'
                }`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className={`text-xs border px-1.5 py-0.5 rounded-full ${QUEST_DIFFICULTY[quest.difficulty] || 'text-gray-400 border-gray-700'}`}>
                        {quest.difficulty}
                      </span>
                      {done && <CheckCircle className="w-3.5 h-3.5 text-green-400" />}
                      {!unlocked && <Lock className="w-3 h-3 text-gray-600" />}
                    </div>
                    <h4 className="font-semibold text-white text-sm leading-tight">{quest.title}</h4>
                    <p className="text-gray-400 text-xs mt-1 line-clamp-2">{quest.description}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-sm font-bold text-yellow-400">+{quest.points}</div>
                    <div className="text-xs text-gray-500">LP</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {!mainDone && (
          <p className="text-xs text-gray-600 text-center mt-4">
            Clear the primary objective to unlock all side missions
          </p>
        )}
      </div>
    </div>
  );
}
