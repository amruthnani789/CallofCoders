import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Crosshair, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AuthPage() {
  const [params] = useSearchParams();
  const [isLogin, setIsLogin] = useState(params.get('mode') !== 'register');
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await login(form.email, form.password);
      } else {
        if (!form.username.trim()) return toast.error('Username required');
        await register(form.username, form.email, form.password);
      }
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Crosshair className="w-10 h-10 text-indigo-400 mx-auto mb-3" />
          <h1 className="font-game text-lg text-indigo-400">{isLogin ? 'SIGN IN' : 'ENLIST NOW'}</h1>
          <p className="text-gray-400 text-sm mt-2">
            {isLogin ? 'Return to the battlefield' : 'Begin your coding mission'}
          </p>
        </div>

        <div className="card border-indigo-900">
          <form onSubmit={handle} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-xs text-gray-400 mb-1">CALLSIGN (USERNAME)</label>
                <input
                  type="text" required value={form.username}
                  onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                  className="w-full bg-navy-900 border border-navy-500 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500 font-mono"
                  placeholder="CodeRecruit"
                />
              </div>
            )}
            <div>
              <label className="block text-xs text-gray-400 mb-1">EMAIL</label>
              <input
                type="email" required value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                className="w-full bg-navy-900 border border-navy-500 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500 font-mono"
                placeholder="recruit@example.com"
              />
            </div>
            <div className="relative">
              <label className="block text-xs text-gray-400 mb-1">PASSWORD</label>
              <input
                type={showPw ? 'text' : 'password'} required value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                className="w-full bg-navy-900 border border-navy-500 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500 font-mono pr-10"
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowPw(v => !v)}
                className="absolute right-3 top-7 text-gray-400 hover:text-white">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Deploying...' : isLogin ? '▶ ENTER BATTLEFIELD' : '▶ ENLIST NOW'}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button onClick={() => setIsLogin(v => !v)} className="text-indigo-400 hover:text-indigo-300 text-sm">
              {isLogin ? "New recruit? Enlist here" : "Already enlisted? Sign in"}
            </button>
          </div>

          {isLogin && (
            <div className="mt-3 text-center text-xs text-gray-500">
              Demo: demo@callofcoders.io / demo123
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
