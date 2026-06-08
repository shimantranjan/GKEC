'use client';

import { useState, useEffect } from 'react';
import { Image as ImageIcon, Plus, Trash2, Upload, AlertCircle } from 'lucide-react';
import { api, GalleryImage } from '@/lib/api';
import SafeImage from '@/components/SafeImage';

export default function AdminGallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadImages() {
      setLoading(true);
      setError('');
      try {
        const data = await api.listGalleryImages();
        setImages(data);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error('Failed to load gallery images:', message);
        setError('Could not retrieve gallery images.');
      } finally {
        setLoading(false);
      }
    }

    void loadImages();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setImageFile(e.target.files[0]);
    }
  };

  // Upload image to gallery
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !category || !imageFile) {
      alert('Please fill out all fields and select a gallery image file.');
      return;
    }

    setSubmitting(true);
    try {
      // 1. Upload file
      const uploadRes = await api.uploadFile(imageFile);
      
      // 2. Log in database
      const created = await api.createGalleryImage({
        title,
        category,
        image_url: uploadRes.url
      });

      setImages(prev => [created, ...prev]);
      
      // Reset
      setTitle('');
      setCategory('');
      setImageFile(null);
      
      const fileInput = document.getElementById('gallery_upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to upload gallery photo: ${message}`);
    } finally {
      setSubmitting(false);
    }
  };

  // Delete image
  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this gallery photo?')) return;
    try {
      await api.deleteGalleryImage(id);
      setImages(prev => prev.filter(img => img.id !== id));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      alert(`Failed to delete photo: ${message}`);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold font-heading text-primary flex items-center">
          <ImageIcon className="h-7 w-7 text-secondary mr-2" />
          Gallery Management
        </h1>
        <p className="text-sm text-slate-500 font-body">
          Upload classrooms, seminars, and events photos to populate the masonry gallery.
        </p>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-100 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-sm font-body">
          <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-5">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 space-y-4">
            <h3 className="font-bold font-heading text-primary text-base pb-3 border-b border-slate-100 flex items-center">
              <Plus className="h-4.5 w-4.5 text-secondary mr-2" />
              Upload New Photo
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 font-body text-xs" noValidate>
              
              {/* Title */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="image_title" className="font-bold text-slate-700">
                  Caption / Photo Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="image_title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Smart Classroom Session"
                  className="border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-secondary transition-all"
                />
              </div>

              {/* Category */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="image_cat" className="font-bold text-slate-700">
                  Gallery Category <span className="text-rose-500">*</span>
                </label>
                <select
                  id="image_cat"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="border border-slate-200 rounded-xl px-3.5 py-2.5 bg-white focus:outline-none focus:border-secondary transition-all"
                >
                  <option value="">Select Category</option>
                  <option value="Classroom">Classroom</option>
                  <option value="Event">Event</option>
                  <option value="Seminar">Seminar</option>
                  <option value="Achievement">Achievement</option>
                </select>
              </div>

              {/* File Upload */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="gallery_upload" className="font-bold text-slate-700 flex items-center">
                  <Upload className="h-4 w-4 mr-1 text-slate-400" />
                  Select Image File <span className="text-rose-500">*</span>
                </label>
                <input
                  type="file"
                  id="gallery_upload"
                  required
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
                {submitting ? 'Uploading image...' : 'Upload Photo'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: List */}
        <div className="lg:col-span-7">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 space-y-4">
            <h3 className="font-bold font-heading text-primary text-base pb-3 border-b border-slate-100">
              Uploaded Gallery Photos
            </h3>

            {loading ? (
              <div className="text-center py-8 font-body text-xs text-slate-400">Loading gallery image list...</div>
            ) : images.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 font-body text-xs">
                {images.map((img) => (
                  <div
                    key={img.id}
                    className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50 flex flex-col justify-between"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      <SafeImage
                        src={img.image_url}
                        alt={img.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 320px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-3 flex justify-between items-center gap-2">
                      <div className="truncate">
                        <span className="font-bold text-slate-800 truncate block">{img.title}</span>
                        <span className="text-xxs text-slate-400 block">{img.category}</span>
                      </div>
                      <button
                        onClick={() => handleDelete(img.id)}
                        className="p-1.5 rounded-lg border border-rose-100 bg-rose-50 text-rose-600 hover:bg-rose-100 shrink-0"
                        title="Delete photo"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                No custom photos uploaded. Default assets are displayed in the main public gallery.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
