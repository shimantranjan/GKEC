'use client';

import { useState, useEffect } from 'react';
import { Award, Plus, Trash2, Upload, AlertCircle } from 'lucide-react';
import { api, Result } from '@/lib/api';

export default function AdminResults() {
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form states
  const [studentName, setStudentName] = useState('');
  const [score, setScore] = useState('');
  const [className, setClassName] = useState('');
  const [examName, setExamName] = useState('');
  const [academicYear, setAcademicYear] = useState('2025-2026');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadResults() {
      setLoading(true);
      setError('');
      try {
        const data = await api.listResults();
        setResults(data);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error('Failed to load results:', message);
        setError('Could not retrieve toppers list.');
      } finally {
        setLoading(false);
      }
    }

    void loadResults();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setPhotoFile(e.target.files[0]);
    }
  };

  // Create topper card
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !score.trim() || !className.trim() || !examName.trim() || !academicYear.trim()) {
      alert('Please fill out all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      let photoUrl = '';

      // Upload file first if selected
      if (photoFile) {
        const uploadRes = await api.uploadFile(photoFile);
        photoUrl = uploadRes.url;
      }

      const created = await api.createResult({
        student_name: studentName,
        score,
        class_name: className,
        exam_name: examName,
        academic_year: academicYear,
        photo_url: photoUrl || undefined
      });

      setResults(prev => [created, ...prev]);
      
      // Reset form
      setStudentName('');
      setScore('');
      setClassName('');
      setExamName('');
      setPhotoFile(null);
      
      // Reset file input element
      const fileInput = document.getElementById('photo_upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to add result card: ${message}`);
    } finally {
      setSubmitting(false);
    }
  };

  // Delete topper card
  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this result card?')) return;
    try {
      await api.deleteResult(id);
      setResults(prev => prev.filter(r => r.id !== id));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to delete: ${message}`);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold font-heading text-primary flex items-center">
          <Award className="h-7 w-7 text-secondary mr-2" />
          Toppers & Achievements Board
        </h1>
        <p className="text-sm text-slate-500 font-body">
          Add board exam high achievers and score cards to motivate students.
        </p>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-100 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-sm font-body">
          <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Create Form */}
        <div className="lg:col-span-5">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 space-y-4">
            <h3 className="font-bold font-heading text-primary text-base pb-3 border-b border-slate-100 flex items-center">
              <Plus className="h-4.5 w-4.5 text-secondary mr-2" />
              Upload Result Achievement
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 font-body text-xs" noValidate>
              
              {/* Student Name */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="student_name" className="font-bold text-slate-700">
                  Student Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="student_name"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Amit Kumar"
                  className="border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-secondary transition-all"
                />
              </div>

              {/* Score */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="score" className="font-bold text-slate-700">
                  Score / Percentage <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="score"
                  required
                  value={score}
                  onChange={(e) => setScore(e.target.value)}
                  placeholder="e.g. 96.8% or 482/500"
                  className="border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-secondary transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Class */}
                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="class_name" className="font-bold text-slate-700">
                    Grade <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="class_name"
                    required
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    placeholder="e.g. Class 10 or Class 12 Science"
                    className="border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-secondary transition-all"
                  />
                </div>

                {/* Exam Name */}
                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="exam_name" className="font-bold text-slate-700">
                    Board Exam <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="exam_name"
                    required
                    value={examName}
                    onChange={(e) => setExamName(e.target.value)}
                    placeholder="e.g. BSEB (Bihar Board) or CBSE"
                    className="border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-secondary transition-all"
                  />
                </div>
              </div>

              {/* Academic Year */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="academic_year" className="font-bold text-slate-700">
                  Academic Year <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="academic_year"
                  required
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  placeholder="e.g. 2025-2026"
                  className="border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-secondary transition-all"
                />
              </div>

              {/* Photo Upload */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="photo_upload" className="font-bold text-slate-700 flex items-center">
                  <Upload className="h-4 w-4 mr-1 text-slate-400" />
                  Student Photo (Optional)
                </label>
                <input
                  type="file"
                  id="photo_upload"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="block w-full border border-slate-200 rounded-xl px-3 py-2 text-slate-400 bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-secondary hover:bg-secondary/90 disabled:bg-slate-300 text-white font-bold py-2.5 rounded-xl shadow-sm transition-all"
              >
                {submitting ? 'Uploading & Creating...' : 'Publish Achievement'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: List Toppers */}
        <div className="lg:col-span-7">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 space-y-4">
            <h3 className="font-bold font-heading text-primary text-base pb-3 border-b border-slate-100">
              Published Achievers List
            </h3>

            {loading ? (
              <div className="text-center py-8 font-body text-xs text-slate-400">Loading results...</div>
            ) : results.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-body text-xs">
                {results.map((res) => (
                  <div
                    key={res.id}
                    className="border border-slate-100 p-4 rounded-xl flex items-center justify-between gap-4 bg-slate-50/50"
                  >
                    <div className="space-y-1 truncate">
                      <h4 className="font-bold text-slate-900 truncate">{res.student_name}</h4>
                      <span className="text-xxs font-semibold text-secondary block">
                        {res.class_name} • {res.exam_name}
                      </span>
                      <span className="text-xs font-black text-slate-700 block">{res.score}</span>
                      <span className="text-xxs text-slate-400 block">{res.academic_year}</span>
                    </div>

                    <button
                      onClick={() => handleDelete(res.id)}
                      className="p-2 rounded-lg border border-rose-100 bg-rose-50 text-rose-600 hover:bg-rose-100 shrink-0"
                      title="Delete card"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                No topper cards uploaded to database. Default records are displayed to clients.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
