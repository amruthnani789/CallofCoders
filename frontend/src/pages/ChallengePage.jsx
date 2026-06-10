import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import HintPanel from '../components/game/HintPanel';
import TestResults from '../components/game/TestResults';
import VictoryModal from '../components/game/VictoryModal';
import AdModal from '../components/game/AdModal';
import { ArrowLeft, Play, RefreshCw, Code, BookOpen, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';

const LANG_LABELS = { python: 'Python 🐍', javascript: 'JavaScript ⚡', typescript: 'TypeScript 🔷' };

export default function ChallengePage() {
  const { challengeId } = useParams();
  const [params] = useSearchParams();
  const stageId = params.get('stageId');
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();

  const [challenge, setChallenge] = useState(null);
  const [code, setCode] = useState('');
  const [lang, setLang] = useState('python');
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState(null);
  const [victory, setVictory] = useState(null);
  const [showPostAd, setShowPostAd] = useState(false);
  const [learningPoints, setLearningPoints] = useState(user?.learning_points || 0);
  const [tab, setTab] = useState('problem');

  useEffect(() => {
    api.get('/progress/curriculum').then(r => {
      for (const stage of r.data.stages) {
        if (stage.challenge.id === challengeId) {
          setChallenge({ ...stage.challenge, stageTitle: stage.title, stageXpReward: stage.xpReward });
          return;
        }
      }
    });
    api.get(`/challenges/starter/${challengeId}?lang=${lang}`).then(r => setCode(r.data.code));
  }, [challengeId]);

  useEffect(() => {
    if (challenge) {
      api.get(`/challenges/starter/${challengeId}?lang=${lang}`).then(r => setCode(r.data.code));
    }
  }, [lang]);

  const handleSubmit = async () => {
    if (!code.trim()) return toast.error('Write some code first!');
    setRunning(true);
    setResults(null);
    try {
      const { data } = await api.post('/challenges/submit', {
        challengeId, code, language: lang, isQuest: false
      });
      setResults(data);
      updateUser(data.user);
      setLearningPoints(data.user.learning_points);

      if (data.allPassed) {
        if (user?.subscription_status !== 'premium') {
          setShowPostAd(true);
        } else {
          setVictory(data);
        }
      } else {
        toast.error(`${data.passed}/${data.total} tests passed. Keep trying!`);
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Submission failed');
    } finally {
      setRunning(false);
    }
  };

  if (!challenge) return <div className="min-h-screen flex items-center justify-center text-indigo-400">Loading mission...</div>;

  const tabs = [
    { id: 'problem', label: 'Brief', icon: BookOpen },
    { id: 'code', label: 'Code', icon: Code },
    { id: 'results', label: 'Intel', icon: Trophy },
  ];

  return (
    <div className="h-[calc(100vh-56px)] flex flex-col lg:flex-row overflow-hidden">
      {/* Left panel: problem */}
      <div className="lg:w-[42%] flex flex-col border-r border-navy-500 overflow-hidden">
        {/* Mobile tabs */}
        <div className="lg:hidden flex border-b border-navy-500">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex-1 flex items-center justify-center gap-1 py-2 text-xs transition-colors ${tab === t.id ? 'text-indigo-400 border-b-2 border-indigo-500 bg-navy-800' : 'text-gray-400'}`}>
              <t.icon className="w-3 h-3" />{t.label}
            </button>
          ))}
        </div>

        <div className={`flex-1 overflow-y-auto p-4 space-y-4 ${tab !== 'problem' && tab !== undefined ? 'hidden lg:block' : ''}`}>
          {/* Back + header */}
          <div>
            <button onClick={() => navigate(`/stage/${stageId}`)} className="flex items-center gap-1 text-gray-400 hover:text-white text-xs mb-3 transition-colors">
              <ArrowLeft className="w-3 h-3" /> Back
            </button>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs border border-red-800 text-red-400 px-2 py-0.5 rounded-full">PRIMARY</span>
              <span className="text-xs text-gray-400">{challenge.difficulty}</span>
            </div>
            <h1 className="text-xl font-bold text-white">{challenge.title}</h1>
            <p className="text-xs text-indigo-400 mt-1">{challenge.stageTitle}</p>
          </div>

          {/* Problem description */}
          <div className="bg-navy-800 border border-navy-500 rounded-xl p-4">
            <h2 className="text-xs font-bold text-gray-300 mb-2 uppercase tracking-wider">Mission Objective</h2>
            <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">{challenge.description}</p>
          </div>

          {/* Test cases preview */}
          {challenge.testCases?.length > 0 && (
            <div>
              <h2 className="text-xs font-bold text-gray-300 mb-2 uppercase tracking-wider">Sample Intel</h2>
              <div className="space-y-2">
                {challenge.testCases.slice(0, 2).map((tc, i) => (
                  <div key={i} className="bg-navy-800 border border-navy-500 rounded-lg p-3 font-mono text-xs">
                    <div className="text-gray-400 mb-1">Input:</div>
                    <div className="text-green-300 mb-2 whitespace-pre">{tc.input}</div>
                    <div className="text-gray-400 mb-1">Output:</div>
                    <div className="text-blue-300 whitespace-pre">{tc.expected}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hints */}
          <HintPanel
            hints={challenge.hints || []}
            challengeId={challengeId}
            isQuest={false}
            learningPoints={learningPoints}
            onPointsUpdate={setLearningPoints}
          />
        </div>
      </div>

      {/* Right panel: editor */}
      <div className={`flex-1 flex flex-col overflow-hidden ${tab === 'problem' ? 'hidden lg:flex' : ''}`}>
        {/* Toolbar */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-navy-500 bg-navy-800 flex-shrink-0">
          <div className="flex items-center gap-2">
            {Object.entries(LANG_LABELS).map(([l, label]) => (
              <button key={l} onClick={() => setLang(l)}
                className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${lang === l ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white hover:bg-navy-700'}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => api.get(`/challenges/starter/${challengeId}?lang=${lang}`).then(r => setCode(r.data.code))}
              className="p-1.5 text-gray-400 hover:text-white hover:bg-navy-700 rounded transition-colors" title="Reset code">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button onClick={handleSubmit} disabled={running}
              className="flex items-center gap-2 btn-primary py-1.5 disabled:opacity-50">
              <Play className="w-4 h-4" />
              {running ? 'Running...' : 'Run & Submit'}
            </button>
          </div>
        </div>

        {/* Monaco Editor */}
        <div className="flex-1 overflow-hidden">
          <Editor
            height="100%"
            language={lang === 'javascript' ? 'javascript' : lang === 'typescript' ? 'typescript' : 'python'}
            value={code}
            onChange={v => setCode(v || '')}
            theme="vs-dark"
            options={{
              fontSize: 14,
              minimap: { enabled: false },
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
              padding: { top: 12 },
              suggestOnTriggerCharacters: true,
              tabSize: lang === 'python' ? 4 : 2,
            }}
          />
        </div>

        {/* Test results */}
        {results && (
          <div className="border-t border-navy-500 bg-navy-800 p-4 max-h-56 overflow-y-auto flex-shrink-0">
            <TestResults results={results.results} passed={results.passed} total={results.total} />
          </div>
        )}
      </div>

      {victory && (
        <VictoryModal
          challengeTitle={challenge.title}
          lpEarned={challenge.points}
          xpEarned={challenge.stageXpReward}
          levelUp={victory.user?.level > user?.level ? victory.user.level : null}
          backUrl={`/stage/${stageId}`}
          onClose={() => setVictory(null)}
        />
      )}

      {showPostAd && (
        <AdModal adType="stage_complete" onComplete={() => {
          setShowPostAd(false);
          setVictory(results);
        }} onClose={() => { setShowPostAd(false); setVictory(results); }} />
      )}
    </div>
  );
}
