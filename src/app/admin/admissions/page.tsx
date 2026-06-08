'use client';

import { useState, useEffect } from 'react';
import { 
  FileCheck, 
  Search, 
  Download, 
  Trash2, 
  Check, 
  Eye, 
  X,
  AlertCircle
} from 'lucide-react';
import { api, Admission } from '@/lib/api';

export default function AdminAdmissions() {
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Selected admission for detail view modal
  const [selectedAdmission, setSelectedAdmission] = useState<Admission | null>(null);

  useEffect(() => {
    async function loadAdmissions() {
      setLoading(true);
      setError('');
      try {
        const data = await api.listAdmissions({ 
          class_name: classFilter || undefined, 
          status: statusFilter || undefined 
        });
        setAdmissions(data);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error('Failed to load admissions:', message);
        setError('Could not retrieve admissions from API.');
      } finally {
        setLoading(false);
      }
    }

    void loadAdmissions();
  }, [classFilter, statusFilter]);

  // Update registration status (Pending, Reviewed, Accepted)
  const handleStatusUpdate = async (id: number, status: string) => {
    try {
      const updated = await api.updateAdmissionStatus(id, status);
      setAdmissions(prev => prev.map(a => a.id === id ? updated : a));
      if (selectedAdmission?.id === id) {
        setSelectedAdmission(updated);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to update status: ${message}`);
    }
  };

  // Delete admission record
  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this admission record permanently?')) return;
    try {
      await api.deleteAdmission(id);
      setAdmissions(prev => prev.filter(a => a.id !== id));
      setSelectedAdmission(null);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to delete record: ${message}`);
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    if (admissions.length === 0) return;
    
    const headers = ['ID', 'Student Name', 'Parent Name', 'Mobile Number', 'Class', 'School Name', 'Address', 'Status', 'Registration Date'];
    const rows = admissions.map(a => [
      a.id,
      a.student_name,
      a.parent_name,
      a.mobile_number,
      a.class_name,
      a.school_name || 'N/A',
      a.address || 'N/A',
      a.status,
      new Date(a.created_at).toLocaleString()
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
    link.setAttribute('download', `gyankunj_admissions_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter list by search term
  const filteredAdmissions = admissions.filter(a => 
    a.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.parent_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.mobile_number.includes(searchTerm)
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Page Title & Export */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading text-primary flex items-center">
            <FileCheck className="h-7 w-7 text-secondary mr-2" />
            Admissions Management
          </h1>
          <p className="text-sm text-slate-500 font-body">
            Review online registrations, update screening status, and export lead spreadsheets.
          </p>
        </div>
        
        <button
          onClick={handleExportCSV}
          disabled={admissions.length === 0}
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

      {/* Filters & Search Row */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100/50 flex flex-col md:flex-row gap-4 justify-between items-center">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Search by student, parent, mobile..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs font-body focus:outline-none focus:border-secondary transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex w-full md:w-auto gap-4 justify-end">
          {/* Class Filter */}
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-2 text-xs font-body bg-white focus:outline-none focus:border-secondary"
          >
            <option value="">All Grades</option>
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

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-2 text-xs font-body bg-white focus:outline-none focus:border-secondary"
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Reviewed">Reviewed</option>
            <option value="Accepted">Accepted</option>
          </select>
        </div>

      </div>

      {/* Admissions Table */}
      {loading ? (
        <div className="text-center py-12 font-body text-slate-400">Loading registrations...</div>
      ) : filteredAdmissions.length > 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 font-body text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-700 font-bold text-left uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Student Name</th>
                  <th className="px-6 py-4">Parent Name</th>
                  <th className="px-6 py-4">Mobile</th>
                  <th className="px-6 py-4">Grade</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredAdmissions.map((admission) => (
                  <tr key={admission.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-primary">{admission.student_name}</td>
                    <td className="px-6 py-4">{admission.parent_name}</td>
                    <td className="px-6 py-4">{admission.mobile_number}</td>
                    <td className="px-6 py-4 font-medium">{admission.class_name}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xxs font-bold uppercase tracking-wider ${
                        admission.status === 'Accepted'
                          ? 'bg-emerald-50 text-emerald-700'
                          : admission.status === 'Reviewed'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}>
                        {admission.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      {new Date(admission.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedAdmission(admission)}
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-500"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(admission.id, 'Accepted')}
                        className="p-1.5 rounded-lg border border-emerald-100 hover:bg-emerald-50 text-emerald-600"
                        title="Accept Application"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(admission.id)}
                        className="p-1.5 rounded-lg border border-rose-100 hover:bg-rose-50 text-rose-600"
                        title="Delete Record"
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
          No admission registrations found matching filters.
        </div>
      )}

      {/* Details Modal */}
      {selectedAdmission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fadeIn font-body">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-100">
            <div className="bg-primary text-white p-5 flex justify-between items-center">
              <h3 className="font-bold font-heading text-base">Admission Registration Details</h3>
              <button onClick={() => setSelectedAdmission(null)} className="p-1 rounded hover:bg-slate-800 text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6 text-sm text-slate-600">
              <div className="grid grid-cols-2 gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xxs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Student Name</span>
                  <span className="font-bold text-primary">{selectedAdmission.student_name}</span>
                </div>
                <div>
                  <span className="text-xxs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Parent Name</span>
                  <span className="font-bold text-primary">{selectedAdmission.parent_name}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xxs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Contact Number</span>
                  <span className="font-bold text-primary">{selectedAdmission.mobile_number}</span>
                </div>
                <div>
                  <span className="text-xxs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Target Grade / Stream</span>
                  <span className="font-bold text-secondary">{selectedAdmission.class_name}</span>
                </div>
              </div>

              <div className="border-b border-slate-100 pb-4">
                <span className="text-xxs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Previous School</span>
                <span>{selectedAdmission.school_name || 'Not provided'}</span>
              </div>

              <div className="border-b border-slate-100 pb-4">
                <span className="text-xxs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Residential Address</span>
                <span>{selectedAdmission.address || 'Not provided'}</span>
              </div>

              <div className="flex justify-between items-center pt-2">
                <div>
                  <span className="text-xxs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Status</span>
                  <span className={`px-2 py-0.5 rounded font-bold text-xxs uppercase tracking-wider ${
                    selectedAdmission.status === 'Accepted'
                      ? 'bg-emerald-50 text-emerald-700'
                      : selectedAdmission.status === 'Reviewed'
                      ? 'bg-blue-50 text-blue-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}>
                    {selectedAdmission.status}
                  </span>
                </div>
                <div className="space-x-2">
                  <button
                    onClick={() => handleStatusUpdate(selectedAdmission.id, 'Reviewed')}
                    className="px-3 py-1.5 rounded-lg border border-blue-100 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold"
                  >
                    Mark Reviewed
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(selectedAdmission.id, 'Accepted')}
                    className="px-3 py-1.5 rounded-lg border border-emerald-100 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold"
                  >
                    Accept Student
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 px-6 py-4 flex justify-between">
              <button
                onClick={() => handleDelete(selectedAdmission.id)}
                className="flex items-center text-rose-600 hover:text-rose-700 text-xs font-semibold"
              >
                <Trash2 className="h-4 w-4 mr-1" /> Delete Record
              </button>
              <button
                onClick={() => setSelectedAdmission(null)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold px-4 py-2 rounded-lg"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
