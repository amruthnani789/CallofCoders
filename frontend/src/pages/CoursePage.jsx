import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { CheckCircle, ChevronRight, ArrowLeft, Zap, BookOpen, Code2, Globe, Database, Cpu } from 'lucide-react';
import toast from 'react-hot-toast';

const COURSES = [
  {
    id: 'python-fundamentals',
    name: 'Python Fundamentals',
    icon: '🐍',
    lang: 'python',
    tagline: 'The best first language. Clean syntax, massive ecosystem.',
    description: 'Start from zero. Variables, loops, functions, OOP, file I/O — the complete foundation. Python is used in data science, AI, automation, web backends, and scripting.',
    difficulty: 'Beginner',
    stages: 6,
    lessons: 42,
    color: 'border-blue-600/60 bg-blue-950/20',
    headerColor: 'bg-blue-900/30',
    tagColor: 'text-blue-400',
    skills: ['Variables & Types', 'Control Flow', 'Data Structures', 'Functions', 'OOP', 'File I/O'],
    badge: null,
  },
  {
    id: 'javascript-fundamentals',
    name: 'JavaScript Fundamentals',
    icon: '⚡',
    lang: 'javascript',
    tagline: 'The language of the web. Runs everywhere.',
    description: 'Learn modern JavaScript (ES2020+). DOM manipulation, async/await, closures, prototypes, and the event loop. Essential for web development and Node.js backends.',
    difficulty: 'Beginner',
    stages: 6,
    lessons: 42,
    color: 'border-yellow-600/60 bg-yellow-950/20',
    headerColor: 'bg-yellow-900/30',
    tagColor: 'text-yellow-400',
    skills: ['Variables & Scope', 'Arrays & Objects', 'Functions', 'Async/Await', 'Closures', 'ES6+'],
    badge: null,
  },
  {
    id: 'typescript-fundamentals',
    name: 'TypeScript',
    icon: '🔷',
    lang: 'typescript',
    tagline: 'JavaScript with superpowers. Industry standard.',
    description: 'TypeScript adds static types to JavaScript. Catch bugs before they run, write self-documenting code, and use modern tooling. Required at most top tech companies.',
    difficulty: 'Intermediate',
    stages: 6,
    lessons: 42,
    color: 'border-cyan-600/60 bg-cyan-950/20',
    headerColor: 'bg-cyan-900/30',
    tagColor: 'text-cyan-400',
    skills: ['Type Annotations', 'Interfaces', 'Generics', 'Classes', 'Decorators', 'Utility Types'],
    badge: 'HOT',
  },
  {
    id: 'data-structures',
    name: 'Data Structures',
    icon: '🗂️',
    lang: 'python',
    tagline: 'The foundation of every coding interview.',
    description: 'Arrays, linked lists, stacks, queues, trees, heaps, and hash tables — implemented from scratch. Understand time and space complexity. Prepare for technical interviews.',
    difficulty: 'Intermediate',
    stages: 8,
    lessons: 56,
    color: 'border-green-600/60 bg-green-950/20',
    headerColor: 'bg-green-900/30',
    tagColor: 'text-green-400',
    skills: ['Arrays & Strings', 'Linked Lists', 'Stacks & Queues', 'Trees', 'Heaps', 'Hash Maps'],
    badge: 'COMING SOON',
    locked: true,
  },
  {
    id: 'algorithms',
    name: 'Algorithms',
    icon: '⚔️',
    lang: 'python',
    tagline: 'Sort, search, and conquer any problem.',
    description: 'Sorting algorithms, binary search, dynamic programming, greedy algorithms, graph traversal. The second half of every technical interview. Taught with visual step-throughs.',
    difficulty: 'Advanced',
    stages: 10,
    lessons: 70,
    color: 'border-red-600/60 bg-red-950/20',
    headerColor: 'bg-red-900/30',
    tagColor: 'text-red-400',
    skills: ['Sorting', 'Binary Search', 'Dynamic Programming', 'Graphs', 'Greedy', 'Backtracking'],
    badge: 'COMING SOON',
    locked: true,
  },
  {
    id: 'web-development',
    name: 'Web Development',
    icon: '🌐',
    lang: 'javascript',
    tagline: 'Build real apps that run in the browser.',
    description: 'HTML, CSS, and JavaScript working together. Build interactive pages, fetch data from APIs, handle forms and routing. A practical, project-based track.',
    difficulty: 'Beginner–Intermediate',
    stages: 8,
    lessons: 56,
    color: 'border-purple-600/60 bg-purple-950/20',
    headerColor: 'bg-purple-900/30',
    tagColor: 'text-purple-400',
    skills: ['HTML & CSS', 'DOM API', 'Fetch & APIs', 'Forms', 'Routing', 'Deployment'],
    badge: 'COMING SOON',
    locked: true,
  },
];

const DIFFICULTY_COLOR = {
  'Beginner': 'text-green-400 border-green-700/50 bg-green-950/20',
  'Intermediate': 'text-yellow-400 border-yellow-700/50 bg-yellow-950/20',
  'Advanced': 'text-red-400 border-red-700/50 bg-red-950/20',
  'Beginner–Intermediate': 'text-blue-400 border-blue-700/50 bg-blue-950/20',
};

export default function CoursePage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(user?.selected_course || 'python-fundamentals');
  const [saving, setSaving] = useState(false);

  const handleSelect = (course) => {
    if (course.locked) return;
    setSelected(course.id);
  };

  const handleConfirm = async () => {
    const course = COURSES.find(c => c.id === selected);
    if (!course || course.locked) return;
    setSaving(true);
    try {
      await api.post('/progress/save-course', {
        selected_course: selected,
        preferred_lang: course.lang,
      });
      updateUser({ selected_course: selected, preferred_lang: course.lang });
      toast.success(`Course set: ${course.name}`);
      navigate('/dashboard');
    } catch (err) {
      toast.error('Failed to save. Try again.');
    } finally {
      setSaving(false);
    }
  };

  const activeCourse = COURSES.find(c => c.id === selected);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <button onClick={() => navigate('/dashboard')}
          className="flex items-center gap-1.5 text-gray-400 hover:text-white text-sm transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-white">Choose Your Course</h1>
          <p className="text-gray-400 text-sm mt-0.5">Pick what you want to master. You can switch anytime.</p>
        </div>
      </div>

      {/* Current selection banner */}
      {user?.selected_course && (
        <div className="mb-5 flex items-center gap-2 text-xs text-indigo-300 bg-indigo-950/30 border border-indigo-800/40 rounded-xl px-4 py-2.5">
          <CheckCircle className="w-3.5 h-3.5" />
          Currently enrolled: <strong>{COURSES.find(c => c.id === user.selected_course)?.name || user.selected_course}</strong>
        </div>
      )}

      {/* Course grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {COURSES.map(course => {
          const isSelected = selected === course.id;
          return (
            <div key={course.id}
              onClick={() => handleSelect(course)}
              className={`relative rounded-2xl border-2 transition-all duration-200 overflow-hidden
                ${course.locked
                  ? 'opacity-50 cursor-not-allowed border-navy-600 bg-navy-800/30'
                  : `cursor-pointer hover:-translate-y-0.5 hover:shadow-xl ${course.color}
                     ${isSelected ? 'ring-2 ring-offset-2 ring-offset-navy-900 ring-indigo-500' : ''}`
                }`}>

              {/* Badge */}
              {course.badge && (
                <div className={`absolute top-2.5 right-2.5 text-xs font-bold px-2 py-0.5 rounded-full
                  ${course.badge === 'HOT' ? 'bg-red-500 text-white' : 'bg-navy-600 text-gray-400 border border-navy-500'}`}>
                  {course.badge}
                </div>
              )}

              {/* Selected check */}
              {isSelected && !course.locked && (
                <div className="absolute top-2.5 left-2.5">
                  <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
                    <CheckCircle className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
              )}

              {/* Header */}
              <div className={`${course.headerColor} px-4 pt-10 pb-3`}>
                <div className="text-3xl mb-1">{course.icon}</div>
                <h2 className="font-bold text-white text-base leading-tight">{course.name}</h2>
                <p className={`text-xs mt-0.5 ${course.tagColor}`}>{course.tagline}</p>
              </div>

              {/* Body */}
              <div className="px-4 py-3 space-y-3">
                <p className="text-xs text-gray-300 leading-relaxed">{course.description}</p>

                {/* Meta row */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-xs border px-2 py-0.5 rounded-full ${DIFFICULTY_COLOR[course.difficulty] || 'text-gray-400 border-gray-700'}`}>
                    {course.difficulty}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />{course.stages} stages
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Zap className="w-3 h-3" />{course.lessons} lessons
                  </span>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-1">
                  {course.skills.map(s => (
                    <span key={s} className="text-xs bg-navy-700/80 text-gray-300 border border-navy-600/50 px-1.5 py-0.5 rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Confirm bar — sticky at bottom */}
      <div className="sticky bottom-4 flex items-center justify-between bg-navy-800/95 border border-navy-600 rounded-2xl px-5 py-3 backdrop-blur-md shadow-xl shadow-black/30">
        <div className="flex items-center gap-3">
          <div className="text-2xl">{activeCourse?.icon}</div>
          <div>
            <p className="text-sm font-bold text-white">{activeCourse?.name}</p>
            <p className={`text-xs ${activeCourse?.tagColor || 'text-gray-400'}`}>{activeCourse?.tagline}</p>
          </div>
        </div>
        <button onClick={handleConfirm} disabled={saving || activeCourse?.locked}
          className="flex items-center gap-2 btn-primary py-2.5 px-6 disabled:opacity-50">
          {saving ? 'Saving...' : 'Confirm & Start'}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
