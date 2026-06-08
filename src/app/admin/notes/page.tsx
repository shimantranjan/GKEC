'use client';

import { useState, useEffect } from 'react';
import { FileText, Plus, Trash2, Upload, AlertCircle, FileDown } from 'lucide-react';
import { api, Note, getMediaUrl } from '@/lib/api';

export default function AdminNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form states
  const [title, setTitle] = useState('');
  const [className, setClassName] = useState('');
  const [subject, setSubject] = useState('');
  const [noteFile, setNoteFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadNotes() {
      setLoading(true);
      setError('');
      try {
        const data = await api.listNotes();
        setNotes(data);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error('Failed to load notes:', message);
        setError('Could not retrieve notes list.');
      } finally {
        setLoading(false);
      }
    }

    void loadNotes();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setNoteFile(e.target.files[0]);
    }
  };

  // Upload note
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !className || !subject.trim() || !noteFile) {
      alert('Please fill out all required fields and select a PDF file.');
      return;
    }

    setSubmitting(true);
    try {
      // 1. Upload file
      const uploadRes = await api.uploadFile(noteFile);
      
      // 2. Log in database
      const created = await api.createNote({
        title,
        class_name: className,
        subject,
        file_url: uploadRes.url
      });

      setNotes(prev => [created, ...prev]);
      
      // Reset
      setTitle('');
      setClassName('');
      setSubject('');
      setNoteFile(null);
      
      const fileInput = document.getElementById('note_upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to upload study note: ${message}`);
    } finally {
      setSubmitting(false);
    }
  };

  // Delete note
  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this study note record?')) return;
    try {
      await api.deleteNote(id);
      setNotes(prev => prev.filter(n => n.id !== id));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to delete note: ${message}`);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold font-heading text-primary flex items-center">
          <FileText className="h-7 w-7 text-secondary mr-2" />
          Study Notes & Materials
        </h1>
        <p className="text-sm text-slate-500 font-body">
          Upload and organize study sheets, syllabus guides, and chapter notes.
        </p>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-100 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-sm font-body">
          <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Upload Form */}
        <div className="lg:col-span-5">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 space-y-4">
            <h3 className="font-bold font-heading text-primary text-base pb-3 border-b border-slate-100 flex items-center">
              <Plus className="h-4.5 w-4.5 text-secondary mr-2" />
              Upload PDF Worksheet
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 font-body text-xs" noValidate>
              
              {/* Title */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="note_title" className="font-bold text-slate-700">
                  Note / Worksheet Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="note_title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Trigonometry Formulas Sheet"
                  className="border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-secondary transition-all"
                />
              </div>

              {/* Class Selection */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="note_class" className="font-bold text-slate-700">
                  Target Grade <span className="text-rose-500">*</span>
                </label>
                <select
                  id="note_class"
                  required
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  className="border border-slate-200 rounded-xl px-3.5 py-2.5 bg-white focus:outline-none focus:border-secondary transition-all"
                >
                  <option value="">Select Grade</option>
                  <option value="Class 6">Class 6</option>
                  <option value="Class 7">Class 7</option>
                  <option value="Class 8">Class 8</option>
                  <option value="Class 9">Class 9</option>
                  <option value="Class 10">Class 10</option>
                  <option value="Class 11 Science">Class 11 Science</option>
                  <option value="Class 11 Commerce">Class 11 Commerce</option>
                  <option value="Class 12 Science">Class 12 Science</option>
                  <option value="Class 12 Commerce">Class 12 Commerce</option>
                </select>
              </div>

              {/* Subject */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="note_subject" className="font-bold text-slate-700">
                  Subject Area <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="note_subject"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Mathematics or Physics"
                  className="border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-secondary transition-all"
                />
              </div>

              {/* File Upload */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="note_upload" className="font-bold text-slate-700 flex items-center">
                  <Upload className="h-4 w-4 mr-1 text-slate-400" />
                  Select File (PDF, Docs) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="file"
                  id="note_upload"
                  required
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                  onChange={handleFileChange}
                  className="block w-full border border-slate-200 rounded-xl px-3 py-2 text-slate-400 bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-secondary hover:bg-secondary/90 disabled:bg-slate-300 text-white font-bold py-2.5 rounded-xl shadow-sm transition-all"
              >
                {submitting ? 'Uploading PDF file...' : 'Upload Notes'}
              </button>
            </form>
          </div>
        </div>

        {/* Right: Uploaded Notes List */}
        <div className="lg:col-span-7">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 space-y-4">
            <h3 className="font-bold font-heading text-primary text-base pb-3 border-b border-slate-100">
              Uploaded Study Materials
            </h3>

            {loading ? (
              <div className="text-center py-8 font-body text-xs text-slate-400">Loading worksheets...</div>
            ) : notes.length > 0 ? (
              <ul className="divide-y divide-slate-100 font-body text-xs text-slate-600 space-y-4 pt-2">
                {notes.map((note) => (
                  <li key={note.id} className="pt-4 first:pt-0 flex justify-between items-center gap-4">
                    <div className="space-y-1 truncate">
                      <h4 className="font-bold text-slate-900 truncate flex items-center">
                        <FileDown className="h-4 w-4 text-emerald-600 mr-1.5 shrink-0" />
                        {note.title}
                      </h4>
                      <span className="text-xxs font-semibold text-secondary block">
                        {note.class_name} • {note.subject}
                      </span>
                      <a
                        href={getMediaUrl(note.file_url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xxs text-slate-400 hover:text-secondary underline block"
                      >
                        Download PDF File Link
                      </a>
                    </div>

                    <button
                      onClick={() => handleDelete(note.id)}
                      className="p-1.5 rounded-lg border border-rose-100 bg-rose-50 text-rose-600 hover:bg-rose-100 shrink-0"
                      title="Delete worksheet"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                No study materials uploaded yet.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
