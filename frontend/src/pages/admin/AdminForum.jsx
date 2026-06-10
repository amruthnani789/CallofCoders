import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { Search, Trash2, ChevronLeft, ChevronRight, CheckCircle, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

function timeAgo(d) {
  const m = Math.floor((Date.now() - new Date(d)) / 60000);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default function AdminForum() {
  const [posts, setPosts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(null);
  const [replies, setReplies] = useState([]);

  const load = useCallback(async () => {
    try {
      const q = new URLSearchParams({ page });
      if (search) q.set('search', search);
      const { data } = await api.get(`/admin/forum/posts?${q}`);
      setPosts(data.posts);
      setTotal(data.total);
      setPages(data.pages);
    } catch { toast.error('Failed to load posts'); }
  }, [page, search]);

  useEffect(() => { load(); }, [load]);

  const loadReplies = async (postId) => {
    if (expanded === postId) { setExpanded(null); return; }
    const { data } = await api.get(`/admin/forum/replies?postId=${postId}`);
    setReplies(data.replies);
    setExpanded(postId);
  };

  const deletePost = async (id) => {
    if (!confirm('Delete this post and all its replies?')) return;
    try {
      await api.delete(`/admin/forum/posts/${id}`);
      toast.success('Post deleted');
      setExpanded(null);
      load();
    } catch { toast.error('Failed'); }
  };

  const deleteReply = async (id) => {
    try {
      await api.delete(`/admin/forum/replies/${id}`);
      toast.success('Reply deleted');
      setReplies(r => r.filter(x => x.id !== id));
    } catch { toast.error('Failed'); }
  };

  return (
    <div className="space-y-4 max-w-5xl">
      <div className="flex items-center justify-between">
        <h1 className="font-game text-xs text-purple-400" style={{ fontSize: '10px' }}>FORUM MODERATION</h1>
        <span className="text-xs text-gray-400">{total} posts</span>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && load()}
          placeholder="Search posts..."
          className="w-full bg-navy-800 border border-navy-500 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
        />
      </div>

      <div className="space-y-2">
        {posts.map(post => (
          <div key={post.id} className="bg-navy-800 border border-navy-600 rounded-xl overflow-hidden">
            <div className="flex items-start gap-3 p-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className={`text-xs px-1.5 py-0.5 rounded border capitalize ${
                    post.category === 'help'     ? 'text-yellow-400 border-yellow-800/60 bg-yellow-950/20' :
                    post.category === 'showcase' ? 'text-green-400 border-green-800/60' :
                    'text-blue-400 border-blue-800/60'
                  }`}>{post.category}</span>
                  {post.is_solved === 1 && <CheckCircle className="w-3.5 h-3.5 text-green-400" />}
                  <span className="text-xs text-indigo-400">{post.username}</span>
                  <span className="text-xs text-gray-500">{timeAgo(post.created_at)}</span>
                  <span className="text-xs text-gray-500">↑{post.votes}</span>
                </div>
                <p className="text-sm font-medium text-white line-clamp-1">{post.title}</p>
                <p className="text-xs text-gray-400 line-clamp-2 mt-0.5">{post.body}</p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button onClick={() => loadReplies(post.id)}
                  className="p-1.5 rounded-lg hover:bg-indigo-900/20 text-gray-400 hover:text-indigo-400 transition-colors">
                  <Eye className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => deletePost(post.id)}
                  className="p-1.5 rounded-lg hover:bg-red-900/20 text-gray-400 hover:text-red-400 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Replies panel */}
            {expanded === post.id && (
              <div className="border-t border-navy-700 bg-navy-900/50 p-3 space-y-2">
                <p className="text-xs text-gray-400 font-medium">{replies.length} replies</p>
                {replies.length === 0 && <p className="text-xs text-gray-600">No replies yet.</p>}
                {replies.map(r => (
                  <div key={r.id} className="flex items-start gap-2 bg-navy-800 rounded-xl p-2.5 border border-navy-700">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs text-indigo-400">{r.username}</span>
                        <span className="text-xs text-gray-500">{timeAgo(r.created_at)}</span>
                        {r.is_answer === 1 && <span className="text-xs text-green-400">✓ accepted</span>}
                      </div>
                      <p className="text-xs text-gray-300 line-clamp-3">{r.body}</p>
                    </div>
                    <button onClick={() => deleteReply(r.id)}
                      className="p-1 rounded hover:bg-red-900/20 text-gray-500 hover:text-red-400 flex-shrink-0 transition-colors">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {pages > 1 && (
        <div className="flex items-center justify-between">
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
  );
}
