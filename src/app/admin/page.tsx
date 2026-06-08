'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  FileCheck, 
  HelpCircle, 
  Bell, 
  Award, 
  FileText, 
  Image as ImageIcon,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { api, DashboardStats } from '@/lib/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadStats() {
      try {
        const data = await api.getStats();
        setStats(data);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error('Failed to load dashboard metrics:', message);
        setError('Could not connect to the API backend. Please ensure the FastAPI server is running.');
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 font-body text-slate-500">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-secondary mb-3"></div>
        <span>Loading dashboard metrics...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold font-heading text-primary">Overview Dashboard</h1>
        <p className="text-sm text-slate-500 font-body">
          Track admissions, coordinate enquiries, and upload classroom files.
        </p>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-100 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-sm font-body">
          <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold block">Connection Error</span>
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Admissions */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider font-body">Admissions</span>
              <h3 className="text-3xl font-black font-heading text-primary">
                {stats?.total_admissions ?? 0}
              </h3>
            </div>
            <div className="bg-blue-50 p-2.5 rounded-xl text-secondary">
              <FileCheck className="h-5 w-5" />
            </div>
          </div>
          <div className="flex justify-between items-center text-xs font-body">
            <span className="text-amber-600 font-semibold bg-amber-50 px-2 py-0.5 rounded">
              {stats?.pending_admissions ?? 0} Pending
            </span>
            <Link href="/admin/admissions" className="text-secondary hover:underline flex items-center font-semibold">
              Manage <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Enquiries */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider font-body">Enquiries</span>
              <h3 className="text-3xl font-black font-heading text-primary">
                {stats?.total_enquiries ?? 0}
              </h3>
            </div>
            <div className="bg-indigo-50 p-2.5 rounded-xl text-indigo-600">
              <HelpCircle className="h-5 w-5" />
            </div>
          </div>
          <div className="flex justify-between items-center text-xs font-body">
            <span className="text-amber-600 font-semibold bg-amber-50 px-2 py-0.5 rounded">
              {stats?.pending_enquiries ?? 0} Unread
            </span>
            <Link href="/admin/enquiries" className="text-indigo-600 hover:underline flex items-center font-semibold">
              Manage <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Notes */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider font-body">Study Notes</span>
              <h3 className="text-3xl font-black font-heading text-primary">
                {stats?.total_notes ?? 0}
              </h3>
            </div>
            <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-600">
              <FileText className="h-5 w-5" />
            </div>
          </div>
          <div className="flex justify-between items-center text-xs font-body">
            <span className="text-slate-400">Class PDF Files</span>
            <Link href="/admin/notes" className="text-emerald-600 hover:underline flex items-center font-semibold">
              Upload <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Gallery */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider font-body">Gallery Images</span>
              <h3 className="text-3xl font-black font-heading text-primary">
                {stats?.total_gallery_images ?? 0}
              </h3>
            </div>
            <div className="bg-amber-50 p-2.5 rounded-xl text-amber-500">
              <ImageIcon className="h-5 w-5" />
            </div>
          </div>
          <div className="flex justify-between items-center text-xs font-body">
            <span className="text-slate-400">Masonry Photos</span>
            <Link href="/admin/gallery" className="text-amber-500 hover:underline flex items-center font-semibold">
              Upload <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

      </div>

      {/* Announcements & Results shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Notices box */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100/50 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold font-heading text-primary flex items-center">
              <Bell className="h-5 w-5 text-secondary mr-2" />
              Notices & Announcements
            </h3>
            <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded font-body">
              {stats?.total_notices ?? 0} Total
            </span>
          </div>
          <p className="text-xs text-slate-500 font-body">
            These announcements scroll as marquee banners on the landing page and represent notice boards.
          </p>
          <div className="pt-2">
            <Link
              href="/admin/notices"
              className="inline-flex items-center space-x-1.5 text-xs font-bold font-body bg-slate-100 text-slate-800 hover:bg-slate-200 px-4 py-2.5 rounded-xl transition-all"
            >
              <span>Manage Notice Board</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Results box */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100/50 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold font-heading text-primary flex items-center">
              <Award className="h-5 w-5 text-secondary mr-2" />
              Toppers & Achievement Cards
            </h3>
            <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded font-body">
              {stats?.total_results ?? 0} Cards
            </span>
          </div>
          <p className="text-xs text-slate-500 font-body">
            Upload student names, scores, and board exam classifications to populate the dynamic toppers grid.
          </p>
          <div className="pt-2">
            <Link
              href="/admin/results"
              className="inline-flex items-center space-x-1.5 text-xs font-bold font-body bg-slate-100 text-slate-800 hover:bg-slate-200 px-4 py-2.5 rounded-xl transition-all"
            >
              <span>Manage Toppers List</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
