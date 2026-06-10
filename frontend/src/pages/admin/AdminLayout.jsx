import React, { useState } from 'react';
import { NavLink, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, Users, MessageSquare, Megaphone,
  LogOut, Crosshair, ChevronRight, Menu, X, Shield
} from 'lucide-react';

const NAV = [
  { to: '/admin',         label: 'Dashboard',    icon: LayoutDashboard, end: true },
  { to: '/admin/users',   label: 'Users',        icon: Users },
  { to: '/admin/forum',   label: 'Forum',        icon: MessageSquare },
  { to: '/admin/announce',label: 'Broadcasts',   icon: Megaphone },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  if (!user?.is_admin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-white mb-2">Access Denied</h1>
          <p className="text-gray-400 text-sm mb-4">Admin access required.</p>
          <button onClick={() => navigate('/dashboard')} className="btn-primary">Back to Game</button>
        </div>
      </div>
    );
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-red-900/40 flex items-center gap-3">
        <div className="w-8 h-8 bg-red-900/40 border border-red-700/50 rounded-lg flex items-center justify-center">
          <Shield className="w-4 h-4 text-red-400" />
        </div>
        <div>
          <div className="font-game text-xs text-red-400" style={{ fontSize: '9px' }}>ADMIN CONSOLE</div>
          <div className="text-xs text-gray-400">{user.username}</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all ${isActive
                ? 'bg-red-900/30 text-red-300 border border-red-800/50'
                : 'text-gray-400 hover:text-white hover:bg-navy-700'}`}>
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-navy-600 space-y-1">
        <button onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-navy-700 w-full transition-all">
          <Crosshair className="w-4 h-4" /> Back to Game
        </button>
        <button onClick={logout}
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-gray-500 hover:text-red-400 hover:bg-red-950/20 w-full transition-all">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-navy-950">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-navy-900 border-r border-navy-700/80 flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-56 bg-navy-900 border-r border-navy-700">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile topbar */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-navy-700 bg-navy-900">
          <button onClick={() => setOpen(true)} className="text-gray-400 hover:text-white">
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-game text-xs text-red-400" style={{ fontSize: '9px' }}>ADMIN CONSOLE</span>
          <div className="w-5" />
        </div>

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
