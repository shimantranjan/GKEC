'use client';

import { useState, useEffect } from 'react';
import { 
  HelpCircle, 
  Search, 
  Download, 
  Trash2, 
  Check, 
  Eye, 
  X,
  AlertCircle
} from 'lucide-react';
import { api, Enquiry } from '@/lib/api';

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Selected enquiry for detail view modal
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  useEffect(() => {
    async function loadEnquiries() {
      setLoading(true);
      setError('');
      try {
        const data = await api.listEnquiries(statusFilter || undefined);
        setEnquiries(data);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error('Failed to load enquiries:', message);
        setError('Could not retrieve enquiries from API.');
      } finally {
        setLoading(false);
      }
    }

    void loadEnquiries();
  }, [statusFilter]);

  // Update status (Pending, Contacted, Closed)
  const handleStatusUpdate = async (id: number, status: string) => {
    try {
      const updated = await api.updateEnquiryStatus(id, status);
      setEnquiries(prev => prev.map(e => e.id === id ? updated : e));
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry(updated);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to update status: ${message}`);
    }
  };

  // Delete enquiry
  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this enquiry record permanently?')) return;
    try {
      await api.deleteEnquiry(id);
      setEnquiries(prev => prev.filter(e => e.id !== id));
      setSelectedEnquiry(null);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to delete record: ${message}`);
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    if (enquiries.length === 0) return;
    
    const headers = ['ID', 'Name', 'Email', 'Mobile Number', 'Message', 'Status', 'Inquiry Date'];
    const rows = enquiries.map(e => [
      e.id,
      e.name,
      e.email || 'N/A',
      e.mobile_number,
      e.message,
      e.status,
      new Date(e.created_at).toLocaleString()
    ]);
    
    // Convert to CSV string, wrapping elements in quotes to handle commas
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `gyankunj_enquiries_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter list by search term
  const filteredEnquiries = enquiries.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.mobile_number.includes(searchTerm) ||
    (e.email && e.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Page Title & Export */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading text-primary flex items-center">
            <HelpCircle className="h-7 w-7 text-secondary mr-2" />
            Enquiries Management
          </h1>
          <p className="text-sm text-slate-500 font-body">
            Track student/parent questions, log contacted status, and export enquiry histories.
          </p>
        </div>
        
        <button
          onClick={handleExportCSV}
          disabled={enquiries.length === 0}
          className="flex items-center space-x-1.5 bg-secondary hover:bg-secondary/90 disabled:bg-slate-300 text-white text-sm font-bold font-body px-4 py-2.5 rounded-xl shadow-md transition-all"
        >
          <Download className="h-4.5 w-4.5" />
          <span>Export CSV</span>
        </button>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-100 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-sm font-body">
          <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Search & Filters */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100/50 flex flex-col md:flex-row gap-4 justify-between items-center">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Search by name, phone, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs font-body focus:outline-none focus:border-secondary transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex w-full md:w-auto gap-4 justify-end">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-2 text-xs font-body bg-white focus:outline-none focus:border-secondary"
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Contacted">Contacted</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

      </div>

      {/* Enquiries Table */}
      {loading ? (
        <div className="text-center py-12 font-body text-slate-400">Loading enquiries...</div>
      ) : filteredEnquiries.length > 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 font-body text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-700 font-bold text-left uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Mobile</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Message Summary</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredEnquiries.map((enquiry) => (
                  <tr key={enquiry.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-primary">{enquiry.name}</td>
                    <td className="px-6 py-4">{enquiry.mobile_number}</td>
                    <td className="px-6 py-4">{enquiry.email || 'N/A'}</td>
                    <td className="px-6 py-4 truncate max-w-xs">{enquiry.message}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xxs font-bold uppercase tracking-wider ${
                        enquiry.status === 'Closed'
                          ? 'bg-slate-100 text-slate-600'
                          : enquiry.status === 'Contacted'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}>
                        {enquiry.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      {new Date(enquiry.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedEnquiry(enquiry)}
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-500"
                        title="View Message"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(enquiry.id, 'Contacted')}
                        className="p-1.5 rounded-lg border border-blue-100 hover:bg-blue-50 text-blue-600"
                        title="Mark Contacted"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(enquiry.id)}
                        className="p-1.5 rounded-lg border border-rose-100 hover:bg-rose-50 text-rose-600"
                        title="Delete Enquiry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 text-slate-400 font-body text-sm shadow-inner">
          No enquiries found matching filters.
        </div>
      )}

      {/* Detail Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fadeIn font-body">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-100">
            <div className="bg-primary text-white p-5 flex justify-between items-center">
              <h3 className="font-bold font-heading text-base">Enquiry Message</h3>
              <button onClick={() => setSelectedEnquiry(null)} className="p-1 rounded hover:bg-slate-800 text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6 text-sm text-slate-600">
              <div className="grid grid-cols-2 gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xxs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Name</span>
                  <span className="font-bold text-primary">{selectedEnquiry.name}</span>
                </div>
                <div>
                  <span className="text-xxs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Mobile Number</span>
                  <span className="font-bold text-primary">{selectedEnquiry.mobile_number}</span>
                </div>
              </div>

              <div className="border-b border-slate-100 pb-4">
                <span className="text-xxs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Email Address</span>
                <span>{selectedEnquiry.email || 'Not provided'}</span>
              </div>

              <div className="border-b border-slate-100 pb-4">
                <span className="text-xxs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Full Message</span>
                <p className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-slate-700 whitespace-pre-wrap leading-relaxed">
                  {selectedEnquiry.message}
                </p>
              </div>

              <div className="flex justify-between items-center pt-2">
                <div>
                  <span className="text-xxs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Status</span>
                  <span className={`px-2 py-0.5 rounded font-bold text-xxs uppercase tracking-wider ${
                    selectedEnquiry.status === 'Closed'
                      ? 'bg-slate-100 text-slate-600'
                      : selectedEnquiry.status === 'Contacted'
                      ? 'bg-blue-50 text-blue-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}>
                    {selectedEnquiry.status}
                  </span>
                </div>
                <div className="space-x-2">
                  <button
                    onClick={() => handleStatusUpdate(selectedEnquiry.id, 'Contacted')}
                    className="px-3 py-1.5 rounded-lg border border-blue-100 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold"
                  >
                    Mark Contacted
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(selectedEnquiry.id, 'Closed')}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
                  >
                    Close Query
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 px-6 py-4 flex justify-between">
              <button
                onClick={() => handleDelete(selectedEnquiry.id)}
                className="flex items-center text-rose-600 hover:text-rose-700 text-xs font-semibold"
              >
                <Trash2 className="h-4 w-4 mr-1" /> Delete Enquiry
              </button>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold px-4 py-2 rounded-lg"
              >
                Close details
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
