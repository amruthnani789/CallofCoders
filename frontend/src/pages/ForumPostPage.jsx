import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  ArrowLeft, ArrowUp, ArrowDown, CheckCircle, Send,
  Trash2, Award, Clock, MessageSquare
} from 'lucide-react';
import toast from 'react-hot-toast';

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

// Minimal code-block renderer: wrap `code` in <code> tags
function renderBody(text) {
  const parts = text.split('`');
  return parts.map((part, i) =>
    i % 2 === 1
      ? <code key={i} className="bg-navy-700 text-green-300 px-1.5 py-0.5 rounded text-sm font-mono">{part}</code>
      : <span key={i}>{part}</span>
  );
}

export default function ForumPostPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [replies, setReplies] = useState([]);
  const [replyBody, setReplyBody] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    try {
      const { data } = await api.get(`/forum/posts/${postId}`);
      setPost(data.post);
      setReplies(data.replies);
    } catch { toast.error('Post not found'); navigate('/forum'); }
  };

  useEffect(() => { load(); }, [postId]);

  const vote = async (targetId, targetType, value) => {
    try {
      await api.post('/forum/vote', { targetId, targetType, value });
      load();
    } catch (err) { toast.error(err.response?.data?.error || 'Vote failed'); }
  };

  const markAnswer = async (replyId) => {
    try {
      await api.post(`/forum/replies/${replyId}/mark-answer`);
      load();
      toast.success('Marked as answer!');
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  const deletePost = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete(`/forum/posts/${postId}`);
      toast.success('Post deleted');
      navigate('/forum');
    } catch { toast.error('Failed to delete'); }
  };

  const submitReply = async (e) => {
    e.preventDefault();
    if (!replyBody.trim()) return;
    setSubmitting(true);
    try {
      await api.post(`/forum/posts/${postId}/replies`, { body: replyBody });
      setReplyBody('');
      load();
      toast.success('Reply posted!');
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSubmitting(false); }
  };

  if (!post) return <div className="min-h-screen flex items-center justify-center text-indigo-400 animate-pulse">Loading...</div>;

  const isOwner = user?.id === post.user_id;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <button onClick={() => navigate('/forum')}
        className="flex items-center gap-1.5 text-gray-400 hover:text-white text-sm mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> War Room
      </button>

      {/* ── Main post ─────────────────────────────────────── */}
      <div className="rounded-2xl bg-navy-800 border border-navy-500 p-5 mb-6">
        <div className="flex gap-4">
          {/* Vote column */}
          <div className="flex flex-col items-center gap-1 flex-shrink-0">
            <button onClick={() => vote(post.id, 'post', 1)}
              className="p-1.5 rounded-lg hover:bg-indigo-900/40 text-gray-400 hover:text-indigo-400 transition-colors">
              <ArrowUp className="w-4 h-4" />
            </button>
            <span className={`text-base font-bold ${post.votes > 0 ? 'text-indigo-400' : post.votes < 0 ? 'text-red-400' : 'text-gray-500'}`}>
              {post.votes}
            </span>
            <button onClick={() => vote(post.id, 'post', -1)}
              className="p-1.5 rounded-lg hover:bg-red-900/30 text-gray-400 hover:text-red-400 transition-colors">
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>

          {/* Post content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${
                  post.category === 'help'     ? 'text-yellow-400 border-yellow-800 bg-yellow-950/20' :
                  post.category === 'showcase' ? 'text-green-400 border-green-800 bg-green-950/20' :
                  post.category === 'feedback' ? 'text-purple-400 border-purple-800 bg-purple-950/20' :
                  'text-blue-400 border-blue-800 bg-blue-950/20'
                }`}>{post.category}</span>
                {post.is_solved === 1 && (
                  <span className="flex items-center gap-1 text-xs text-green-400 bg-green-900/30 border border-green-800 px-2 py-0.5 rounded-full">
                    <CheckCircle className="w-3 h-3" /> Solved
                  </span>
                )}
              </div>
              {isOwner && (
                <button onClick={deletePost}
                  className="p-1.5 text-gray-600 hover:text-red-400 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <h1 className="text-xl font-bold text-white mb-3">{post.title}</h1>
            <div className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">{renderBody(post.body)}</div>

            <div className="flex items-center gap-3 mt-4 text-xs text-gray-500 border-t border-navy-600 pt-3">
              <span className="text-indigo-400/80 font-medium">{post.username}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />{timeAgo(post.created_at)}
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare className="w-3 h-3" />{replies.length} {replies.length === 1 ? 'reply' : 'replies'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Replies ─────────────────────────────────────────── */}
      {replies.length > 0 && (
        <div className="space-y-3 mb-6">
          <h2 className="font-game text-xs text-indigo-400">
            {replies.length} {replies.length === 1 ? 'REPLY' : 'REPLIES'}
          </h2>
          {replies.map(reply => (
            <div key={reply.id}
              className={`rounded-xl border p-4 transition-all ${reply.is_answer === 1
                ? 'border-green-700 bg-green-950/20'
                : 'border-navy-500 bg-navy-800/60'}`}>
              <div className="flex gap-3">
                <div className="flex flex-col items-center gap-0.5 flex-shrink-0">
                  <button onClick={() => vote(reply.id, 'reply', 1)}
                    className="p-1 rounded hover:bg-indigo-900/30 text-gray-500 hover:text-indigo-400 transition-colors">
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <span className={`text-xs font-bold ${reply.votes > 0 ? 'text-indigo-400' : 'text-gray-500'}`}>
                    {reply.votes}
                  </span>
                  <button onClick={() => vote(reply.id, 'reply', -1)}
                    className="p-1 rounded hover:bg-red-900/20 text-gray-500 hover:text-red-400 transition-colors">
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex-1 min-w-0">
                  {reply.is_answer === 1 && (
                    <div className="flex items-center gap-1.5 text-xs text-green-400 mb-2">
                      <Award className="w-3.5 h-3.5" /> Accepted Answer
                    </div>
                  )}
                  <div className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">
                    {renderBody(reply.body)}
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="text-indigo-400/70">{reply.username}</span>
                      <span>{timeAgo(reply.created_at)}</span>
                    </div>
                    {isOwner && reply.is_answer !== 1 && (
                      <button onClick={() => markAnswer(reply.id)}
                        className="text-xs flex items-center gap-1 text-gray-500 hover:text-green-400 transition-colors">
                        <CheckCircle className="w-3.5 h-3.5" /> Accept
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Reply form ────────────────────────────────────── */}
      <div className="rounded-2xl bg-navy-800 border border-navy-600 p-5">
        <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-indigo-400" /> Your Reply
        </h3>
        <form onSubmit={submitReply} className="space-y-3">
          <textarea
            value={replyBody}
            onChange={e => setReplyBody(e.target.value)}
            placeholder="Share what you know. Paste code with `backticks`."
            rows={5}
            className="w-full bg-navy-900 border border-navy-500 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-indigo-500 font-mono resize-none transition-colors"
          />
          <div className="flex justify-end">
            <button type="submit" disabled={submitting || !replyBody.trim()}
              className="btn-primary flex items-center gap-2 py-2 px-5 disabled:opacity-50">
              <Send className="w-4 h-4" />
              {submitting ? 'Posting...' : 'Post Reply'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
