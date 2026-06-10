import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Crosshair, User, LogOut, Zap, Star, Trophy, MessageSquare, LayoutDashboard, Shield, BookOpen } from 'lucide-react';
import PixelSprite from '../game/PixelSprite';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();

  const navLink = (to, Icon, label, end = false) => {
    const active = end ? pathname === to : pathname === to || pathname.startsWith(to + '/');
    return (
      <Link to={to}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${active
          ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-700/50'
          : 'text-gray-400 hover:text-white hover:bg-navy-700 border border-transparent'}`}>
        <Icon className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">{label}</span>
      </Link>
    );
  };

  return (
    <nav className="sticky top-0 z-50 bg-navy-900/95 border-b border-navy-600/60 backdrop-blur-md shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        {/* Logo — links to true homepage (/) */}
        <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
          <div className="w-7 h-7 rounded-lg bg-indigo-600/20 border border-indigo-700/40 flex items-center justify-center group-hover:bg-indigo-600/30 transition-colors">
            <Crosshair className="w-4 h-4 text-indigo-400" />
          </div>
          <span className="font-game hidden md:block tracking-widest" style={{ fontSize: '7px', color: '#818cf8' }}>
            CALL OF CODERS
          </span>
        </Link>

        {/* Sprite avatar */}
        <div className="flex-shrink-0 -mb-1">
          <PixelSprite type={user?.avatar_class || 'warrior'} scale={2} fps={2} />
        </div>

        {/* Nav links */}
        <div className="flex items-center gap-1 flex-1 justify-center">
          {navLink('/dashboard', LayoutDashboard, 'Map', true)}
          {navLink('/courses', BookOpen, 'Courses')}
          {navLink('/forum', MessageSquare, 'War Room')}
          {user?.is_admin && navLink('/admin', Shield, 'Admin')}
        </div>

        {/* Stats + user */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="hidden sm:flex items-center gap-2 bg-navy-800 border border-navy-600/60 rounded-xl px-3 py-1.5 text-xs">
            <span className="flex items-center gap-1 text-yellow-400 font-medium">
              <Star className="w-3 h-3" />{user?.learning_points || 0}
            </span>
            <span className="text-navy-500 select-none">·</span>
            <span className="flex items-center gap-1 text-purple-400 font-medium">
              <Zap className="w-3 h-3" />{user?.xp || 0}
            </span>
            <span className="text-navy-500 select-none">·</span>
            <span className="flex items-center gap-1 text-green-400 font-medium">
              <Trophy className="w-3 h-3" />Lv.{user?.level || 1}
            </span>
          </div>

          {user?.subscription_status === 'premium'
            ? <span className="text-xs px-2 py-0.5 bg-yellow-500/15 text-yellow-400 rounded-full border border-yellow-600/30 font-bold">PRO</span>
            : <span className="text-xs px-2 py-0.5 bg-navy-800 text-gray-500 rounded-full border border-navy-600">FREE</span>
          }

          <Link to="/profile"
            className="w-7 h-7 rounded-xl bg-navy-800 border border-navy-600 flex items-center justify-center hover:border-indigo-700 transition-colors">
            <User className="w-3.5 h-3.5 text-gray-400" />
          </Link>
          <button onClick={logout}
            className="w-7 h-7 rounded-xl bg-navy-800 border border-navy-600 flex items-center justify-center hover:border-red-800 hover:bg-red-950/20 transition-all">
            <LogOut className="w-3.5 h-3.5 text-gray-500 hover:text-red-400 transition-colors" />
          </button>
        </div>
      </div>
    </nav>
  );
}
