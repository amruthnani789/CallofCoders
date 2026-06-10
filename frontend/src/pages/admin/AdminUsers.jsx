import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import PixelSprite from '../../components/game/PixelSprite';
import {
  Search, Crown, Shield, Ban, UserCheck, Trash2,
  Edit, ChevronLeft, ChevronRight, X, Check
} from 'lucide-react';
import toast from 'react-hot-toast';

const SUB_COLORS = {
  premium: 'text-yellow-400 bg-yellow-900/30 border-yellow-800/40',
  trial:   'text-indigo-400 bg-indigo-900/30 border-indigo-800/40',
};

function EditUserModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({
    subscription_status: user.subscription_status,
    learning_points: user.learning_points,
    level: user.level,
    xp: user.xp,
    is_admin: user.is_admin ? 1 : 0,
    avatar_class: user.avatar_class || 'warrior',
  });

  const save = async () => {
    try {
      await api.patch(`/admin/users/${user.id}`, form);
      toast.success('User updated');
      onSave();
      onClose();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-navy-800 border border-navy-600 rounded-2xl p-6 w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-white">Edit: {user.username}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><X className="w-4 h-4" /></button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Subscription</label>
            <select value={form.subscription_status}
              onChange={e => setForm(f => ({ ...f, subscription_status: e.target.value }))}
              className="w-full bg-navy-700 border border-navy-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500">
              <option value="trial">Trial</option>
              <option value="premium">Premium</option>
            </select>
          </div>
          {[
            ['learning_points', 'Learning Points'],
            ['level', 'Level'],
            ['xp', 'XP'],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="block text-xs text-gray-400 mb-1">{label}</label>
              <input type="number" value={form[key]}
                onChange={e => setForm(f => ({ ...f, [key]: Number(e.target.value) }))}
                className="w-full bg-navy-700 border border-navy-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
          ))}
          <div>
            <label className="block text-xs text-gray-400 mb-1">Avatar Class</label>
            <select value={form.avatar_class}
              onChange={e => setForm(f => ({ ...f, avatar_class: e.target.value }))}
              className="w-full bg-navy-700 border border-navy-500 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500">
              <option value="warrior">Warrior</option>
              <option value="mage">Mage</option>
              <option value="archer">Archer</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="is_admin" checked={!!form.is_admin}
              onChange={e => setForm(f => ({ ...f, is_admin: e.target.checked ? 1 : 0 }))}
              className="rounded" />
            <label htmlFor="is_admin" className="text-sm text-gray-300">Admin access</label>
          </div>
        </div>

        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="btn-ghost flex-1 py-2">Cancel</button>
          <button onClick={save} className="btn-primary flex-1 py-2">Save</button>
        </div>
      </div>
    </div>
  );
}

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [subscription, setSubscription] = useState('all');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const q = new URLSearchParams({ page, subscription });
      if (search) q.set('search', search);
      const { data } = await api.get(`/admin/users?${q}`);
      setUsers(data.users);
      setTotal(data.total);
      setPages(data.pages);
    } catch { toast.error('Failed to load users'); }
    finally { setLoading(false); }
  }, [page, search, subscription]);

  useEffect(() => { load(); }, [load]);

  const ban = async (id, isBanned) => {
    const reason = isBanned ? undefined : prompt('Ban reason:');
    if (!isBanned && !reason) return;
    try {
      if (isBanned) await api.post(`/admin/users/${id}/unban`);
      else await api.post(`/admin/users/${id}/ban`, { reason });
      toast.success(isBanned ? 'User unbanned' : 'User banned');
      load();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  const deleteUser = async (id, username) => {
    if (!confirm(`Delete ${username}? This cannot be undone.`)) return;
    try {
      await api.delete(`/admin/users/${id}`);
      toast.success('User deleted');
      load();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  return (
    <div className="space-y-4 max-w-6xl">
      <div className="flex items-center justify-between">
        <h1 className="font-game text-xs text-indigo-400" style={{ fontSize: '10px' }}>USER MANAGEMENT</h1>
        <span className="text-xs text-gray-400">{total} total</span>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && load()}
            placeholder="Search username or email..."
            className="w-full bg-navy-800 border border-navy-500 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        </div>
        <select value={subscription} onChange={e => setSubscription(e.target.value)}
          className="bg-navy-800 border border-navy-500 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500">
          <option value="all">All plans</option>
          <option value="premium">Premium</option>
          <option value="trial">Trial</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-navy-800 border border-navy-600 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-600">
                {['Sprite', 'User', 'Level', 'XP', 'LP', 'Plan', 'Joined', 'Actions'].map(h => (
                  <th key={h} className="px-3 py-2.5 text-left text-xs text-gray-400 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={8} className="px-3 py-8 text-center text-gray-500 text-xs">Loading...</td></tr>
              ) : users.map(u => (
                <tr key={u.id} className={`border-b border-navy-700/50 hover:bg-navy-700/30 transition-colors ${u.is_banned ? 'opacity-50' : ''}`}>
                  <td className="px-3 py-2">
                    <PixelSprite type={u.avatar_class || 'warrior'} scale={2} fps={0} />
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-medium text-white">{u.username}</span>
                      {u.is_admin ? <Shield className="w-3 h-3 text-red-400" /> : null}
                      {u.is_banned ? <Ban className="w-3 h-3 text-red-500" /> : null}
                    </div>
                    <div className="text-xs text-gray-500 truncate max-w-[160px]">{u.email}</div>
                  </td>
                  <td className="px-3 py-2 text-indigo-400 font-mono text-xs">{u.level}</td>
                  <td className="px-3 py-2 text-purple-400 font-mono text-xs">{u.xp}</td>
                  <td className="px-3 py-2 text-yellow-400 font-mono text-xs">{u.learning_points}</td>
                  <td className="px-3 py-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${SUB_COLORS[u.subscription_status] || 'text-gray-400 border-gray-700'}`}>
                      {u.subscription_status}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-xs text-gray-500">
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setEditing(u)}
                        className="p-1.5 rounded-lg hover:bg-indigo-900/30 text-gray-400 hover:text-indigo-400 transition-colors">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => ban(u.id, !!u.is_banned)}
                        className={`p-1.5 rounded-lg transition-colors ${u.is_banned ? 'hover:bg-green-900/20 text-gray-400 hover:text-green-400' : 'hover:bg-red-900/20 text-gray-400 hover:text-red-400'}`}>
                        {u.is_banned ? <UserCheck className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                      </button>
                      <button onClick={() => deleteUser(u.id, u.username)}
                        className="p-1.5 rounded-lg hover:bg-red-900/20 text-gray-400 hover:text-red-400 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-navy-700">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-white disabled:opacity-30 transition-colors">
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>
            <span className="text-xs text-gray-400">Page {page} of {pages}</span>
            <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-white disabled:opacity-30 transition-colors">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {editing && (
        <EditUserModal user={editing} onClose={() => setEditing(null)} onSave={load} />
      )}
    </div>
  );
}
