import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Megaphone, Send, Trash2, Info, AlertTriangle, CheckCircle, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

const TYPES = [
  { id: 'info',    label: 'Info',    icon: Info,          color: 'text-blue-400  border-blue-800/50  bg-blue-950/20' },
  { id: 'success', label: 'Success', icon: CheckCircle,   color: 'text-green-400 border-green-800/50 bg-green-950/20' },
  { id: 'warning', label: 'Warning', icon: AlertTriangle, color: 'text-yellow-400 border-yellow-800/50 bg-yellow-950/20' },
  { id: 'urgent',  label: 'Urgent',  icon: Zap,           color: 'text-red-400   border-red-800/50   bg-red-950/20' },
];

function AnnCard({ ann, onDelete }) {
  const meta = TYPES.find(t => t.id === ann.type) || TYPES[0];
  return (
    <div className={`flex items-start gap-3 p-3 rounded-xl border ${meta.color}`}>
      <meta.icon className={`w-4 h-4 flex-shrink-0 mt-0.5 ${meta.color.split(' ')[0]}`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-white">{ann.message}</p>
        <p className="text-xs text-gray-500 mt-0.5">{new Date(ann.created_at).toLocaleString()}</p>
      </div>
      <button onClick={() => onDelete(ann.id)}
        className="p-1 rounded hover:bg-red-900/20 text-gray-500 hover:text-red-400 flex-shrink-0 transition-colors">
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export default function AdminAnnounce() {
  const [announcements, setAnnouncements] = useState([]);
  const [message, setMessage] = useState('');
  const [type, setType] = useState('info');
  const [posting, setPosting] = useState(false);

  const load = () => {
    api.get('/admin/announcements').then(r => setAnnouncements(r.data.announcements)).catch(console.error);
  };

  useEffect(() => { load(); }, []);

  const post = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setPosting(true);
    try {
      await api.post('/admin/announcements', { message, type });
      toast.success('Broadcast sent!');
      setMessage('');
      load();
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setPosting(false); }
  };

  const del = async (id) => {
    await api.delete(`/admin/announcements/${id}`);
    setAnnouncements(a => a.filter(x => x.id !== id));
    toast.success('Removed');
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="font-game text-xs text-orange-400" style={{ fontSize: '10px' }}>BROADCAST SYSTEM</h1>

      {/* Composer */}
      <div className="bg-navy-800 border border-navy-600 rounded-2xl p-5">
        <h2 className="font-semibold text-white flex items-center gap-2 mb-4">
          <Megaphone className="w-4 h-4 text-orange-400" /> Send Broadcast
        </h2>
        <form onSubmit={post} className="space-y-3">
          <div className="flex gap-2 flex-wrap">
            {TYPES.map(t => (
              <button key={t.id} type="button" onClick={() => setType(t.id)}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors ${type === t.id
                  ? t.color
                  : 'bg-navy-700 border-navy-500 text-gray-400 hover:border-navy-400'}`}>
                <t.icon className="w-3 h-3" />{t.label}
              </button>
            ))}
          </div>
          <textarea value={message} onChange={e => setMessage(e.target.value)}
            placeholder="Message shown to all users on their dashboard..."
            rows={3}
            className="w-full bg-navy-700 border border-navy-500 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-indigo-500 resize-none"
          />
          <button type="submit" disabled={posting || !message.trim()}
            className="btn-primary flex items-center gap-2 py-2 disabled:opacity-50">
            <Send className="w-4 h-4" />
            {posting ? 'Sending...' : 'Broadcast to All Users'}
          </button>
        </form>
      </div>

      {/* Active broadcasts */}
      <div>
        <h2 className="font-game text-xs text-gray-400 mb-3" style={{ fontSize: '9px' }}>
          ACTIVE BROADCASTS ({announcements.length})
        </h2>
        {announcements.length === 0 ? (
          <p className="text-xs text-gray-500 text-center py-8">No active broadcasts.</p>
        ) : (
          <div className="space-y-2">
            {announcements.map(a => <AnnCard key={a.id} ann={a} onDelete={del} />)}
          </div>
        )}
      </div>
    </div>
  );
}
