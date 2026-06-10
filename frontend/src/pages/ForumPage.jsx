import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import { MessageSquare, Plus, Search, CheckCircle, ChevronRight, ArrowUp, Flame, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORIES = [
  { id: 'all',       label: 'All',         color: 'text-gray-300' },
  { id: 'general',   label: 'General',     color: 'text-blue-400' },
  { id: 'help',      label: 'Get Help',    color: 'text-yellow-400' },
  { id: 'showcase',  label: 'Showcase',    color: 'text-green-400' },
  { id: 'feedback',  label: 'Feedback',    color: 'text-purple-400' },
];

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function ForumPage() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const category = params.get('cat') || 'all';

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const q = new URLSearchParams({ category, limit: 30 });
      if (search) q.set('search', search);
      const { data } = await api.get(`/forum/posts?${q}`);
      setPosts(data.posts);
      setTotal(data.total);
    } catch { toast.error('Failed to load posts'); }
    finally { setLoading(false); }
  }, [category, search]);

  useEffect(() => { load(); }, [load]);

  const setCategory = (id) => {
    const p = new URLSearchParams(params);
    p.set('cat', id);
    setParams(p);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-indigo-400" /> War Room
          </h1>
          <p className="text-gray-400 text-sm mt-0.5">Ask questions, share solutions, get unstuck</p>
        </div>
        <button onClick={() => navigate('/forum/new')}
          className="btn-primary flex items-center gap-2 py-2">
          <Plus className="w-4 h-4" /> New Post
        </button>
      </div>

      {/* Search + Category filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && load()}
            placeholder="Search posts..."
            className="w-full bg-navy-800 border border-navy-500 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => setCategory(c.id)}
              className={`flex-shrink-0 text-xs px-3 py-2 rounded-lg border transition-colors ${category === c.id
                ? 'bg-indigo-600 text-white border-indigo-500'
                : 'bg-navy-800 border-navy-500 text-gray-400 hover:border-navy-400'}`}>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Posts list */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="card animate-pulse h-24 bg-navy-700/50" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="font-medium">No posts yet</p>
          <p className="text-sm mt-1">Be the first to ask a question!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {posts.map(post => (
            <div key={post.id}
              onClick={() => navigate(`/forum/post/${post.id}`)}
              className="card cursor-pointer hover:border-indigo-700 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-950/20 transition-all group">
              <div className="flex gap-3">
                {/* Vote count */}
                <div className="flex flex-col items-center gap-0.5 flex-shrink-0 min-w-[36px]">
                  <ArrowUp className="w-3.5 h-3.5 text-gray-500" />
                  <span className={`text-sm font-bold ${post.votes > 0 ? 'text-indigo-400' : 'text-gray-500'}`}>
                    {post.votes}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${
                          post.category === 'help'     ? 'text-yellow-400 border-yellow-800 bg-yellow-950/20' :
                          post.category === 'showcase' ? 'text-green-400 border-green-800 bg-green-950/20' :
                          post.category === 'feedback' ? 'text-purple-400 border-purple-800 bg-purple-950/20' :
                          'text-blue-400 border-blue-800 bg-blue-950/20'
                        }`}>{post.category}</span>
                        {post.is_solved === 1 && (
                          <span className="flex items-center gap-1 text-xs text-green-400">
                            <CheckCircle className="w-3 h-3" /> solved
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-white text-sm group-hover:text-indigo-300 transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h3>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-300 flex-shrink-0 mt-0.5" />
                  </div>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                    <span className="text-indigo-400/70">{post.username}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />{timeAgo(post.created_at)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {total > 30 && (
        <p className="text-center text-xs text-gray-500 mt-4">Showing 30 of {total} posts</p>
      )}
    </div>
  );
}
