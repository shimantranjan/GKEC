'use client';

import { useState, useEffect } from 'react';
import { Bell, Plus, Trash2, ToggleLeft, ToggleRight, AlertCircle, Check } from 'lucide-react';
import { api, Notice } from '@/lib/api';

export default function AdminNotices() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadNotices() {
      setLoading(true);
      setError('');
      try {
        const data = await api.listNotices(false); // list all, not just active
        setNotices(data);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error('Failed to load notices:', message);
        setError('Could not retrieve notices list.');
      } finally {
        setLoading(false);
      }
    }

    void loadNotices();
  }, []);

  // Create notice
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSubmitting(true);
    try {
      const created = await api.createNotice({ 
        title, 
        content: content.trim() || undefined, 
        is_active: isActive 
      });
      setNotices(prev => [created, ...prev]);
      setTitle('');
      setContent('');
      setIsActive(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to create announcement: ${message}`);
    } finally {
      setSubmitting(false);
    }
  };

  // Toggle active status
  const handleToggleActive = async (notice: Notice) => {
    try {
      const updated = await api.updateNotice(notice.id, { is_active: !notice.is_active });
      setNotices(prev => prev.map(n => n.id === notice.id ? updated : n));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to update notice status: ${message}`);
    }
  };

  // Delete notice
  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this notice permanently?')) return;
    try {
      await api.deleteNotice(id);
      setNotices(prev => prev.filter(n => n.id !== id));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to delete notice: ${message}`);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold font-heading text-primary flex items-center">
          <Bell className="h-7 w-7 text-secondary mr-2" />
          Notice Board & Announcements
        </h1>
        <p className="text-sm text-slate-500 font-body">
          Manage announcements displayed on the landing page ticker.
        </p>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-100 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-sm font-body">
          <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Create Announcement */}
        <div className="lg:col-span-5">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 space-y-4">
            <h3 className="font-bold font-heading text-primary text-base pb-3 border-b border-slate-100 flex items-center">
              <Plus className="h-4.5 w-4.5 text-secondary mr-2" />
              Create Announcement
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 font-body text-xs">
              {/* Notice Title */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="notice_title" className="font-bold text-slate-700">
                  Headline Text <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="notice_title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. CBSE Class 10/12 Batches start from June 15th."
                  className="border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-secondary transition-all"
                />
              </div>

              {/* Notice Content (Optional) */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="notice_content" className="font-bold text-slate-700">
                  Additional Details (Optional)
                </label>
                <textarea
                  id="notice_content"
                  rows={3}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="e.g. Visit the office between 4 PM to 7 PM to collect brochures."
                  className="border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-secondary transition-all resize-none"
                ></textarea>
              </div>

              {/* Active Toggle */}
              <div className="flex items-center justify-between py-2 border-t border-b border-slate-100">
                <span className="font-bold text-slate-700">Display Immediately</span>
                <button
                  type="button"
                  onClick={() => setIsActive(!isActive)}
                  className="text-secondary focus:outline-none"
                >
                  {isActive ? (
                    <ToggleRight className="h-9 w-9 text-secondary" />
                  ) : (
                    <ToggleLeft className="h-9 w-9 text-slate-300" />
                  )}
                </button>
              </div>

              <button
                type="submit"
                disabled={submitting || !title.trim()}
                className="w-full bg-secondary hover:bg-secondary/90 disabled:bg-slate-300 text-white font-bold py-2.5 rounded-xl shadow-sm transition-all"
              >
                {submitting ? 'Creating...' : 'Publish Notice'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Notices List */}
        <div className="lg:col-span-7">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 space-y-4">
            <h3 className="font-bold font-heading text-primary text-base pb-3 border-b border-slate-100">
              Active & Archived Notices
            </h3>
            
            {loading ? (
              <div className="text-center py-8 font-body text-xs text-slate-400">Loading notice board...</div>
            ) : notices.length > 0 ? (
              <ul className="divide-y divide-slate-100 font-body text-xs text-slate-600 space-y-4 pt-2">
                {notices.map((notice) => (
                  <li key={notice.id} className="pt-4 first:pt-0 flex justify-between items-start gap-4">
                    <div className="space-y-1.5 flex-grow">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{notice.title}</span>
                        <span className={`px-2 py-0.5 rounded text-xxs font-bold uppercase ${
                          notice.is_active 
                            ? 'bg-emerald-50 text-emerald-700' 
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          {notice.is_active ? 'Active' : 'Archived'}
                        </span>
                      </div>
                      {notice.content && <p className="text-slate-500 text-xs">{notice.content}</p>}
                      <span className="text-xxs text-slate-400 block">
                        Published: {new Date(notice.created_at).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex space-x-1.5 shrink-0">
                      <button
                        onClick={() => handleToggleActive(notice)}
                        className={`p-1.5 rounded-lg border transition-all ${
                          notice.is_active 
                            ? 'border-emerald-100 bg-emerald-50 text-emerald-600 hover:bg-emerald-100' 
                            : 'border-slate-200 bg-slate-50 text-slate-400 hover:bg-slate-100'
                        }`}
                        title={notice.is_active ? 'Archive Announcement' : 'Publish Announcement'}
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(notice.id)}
                        className="p-1.5 rounded-lg border border-rose-100 bg-rose-50 text-rose-600 hover:bg-rose-100"
                        title="Delete Announcement"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                No announcements published yet.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
