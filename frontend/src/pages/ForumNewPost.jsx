import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft, Send } from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORIES = ['general', 'help', 'showcase', 'feedback'];

export default function ForumNewPost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', body: '', category: 'help' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return toast.error('Title and body are required');
    setSubmitting(true);
    try {
      const { data } = await api.post('/forum/posts', form);
      toast.success('Post created!');
      navigate(`/forum/post/${data.post.id}`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to post');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <button onClick={() => navigate('/forum')}
        className="flex items-center gap-1.5 text-gray-400 hover:text-white text-sm mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to War Room
      </button>

      <h1 className="text-2xl font-bold text-white mb-6">New Post</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs text-gray-400 mb-1.5 uppercase tracking-wider">Category</label>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(c => (
              <button key={c} type="button" onClick={() => setForm(f => ({ ...f, category: c }))}
                className={`text-sm px-3 py-1.5 rounded-lg border transition-colors capitalize ${form.category === c
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-navy-800 border-navy-500 text-gray-300 hover:border-navy-400'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1.5 uppercase tracking-wider">Title</label>
          <input type="text" required value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            placeholder="Be specific — what are you trying to do?"
            className="w-full bg-navy-800 border border-navy-500 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
            maxLength={200}
          />
          <div className="text-right text-xs text-gray-600 mt-1">{form.title.length}/200</div>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1.5 uppercase tracking-wider">Details</label>
          <textarea required value={form.body}
            onChange={e => setForm(f => ({ ...f, body: e.target.value }))}
            placeholder="Describe your question or share your solution. Paste code with backticks: `code here`"
            rows={10}
            className="w-full bg-navy-800 border border-navy-500 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 font-mono text-sm resize-none transition-colors"
          />
        </div>

        <div className="bg-navy-800 border border-navy-600 rounded-xl p-3 text-xs text-gray-400">
          <p className="font-medium text-gray-300 mb-1">Posting tips:</p>
          <ul className="space-y-0.5 list-disc list-inside">
            <li>Include what you tried and what error you got</li>
            <li>Paste your code — people can't help without seeing it</li>
            <li>Use <code className="text-green-300">backticks</code> for inline code</li>
          </ul>
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={() => navigate('/forum')} className="btn-ghost py-3 px-6">
            Cancel
          </button>
          <button type="submit" disabled={submitting}
            className="btn-primary flex items-center gap-2 py-3 px-6 flex-1 justify-center disabled:opacity-50">
            <Send className="w-4 h-4" />
            {submitting ? 'Posting...' : 'Post to War Room'}
          </button>
        </div>
      </form>
    </div>
  );
}
