'use client';

import { useState, useEffect } from 'react';
import { ImageIcon } from 'lucide-react';
import { api, GalleryImage } from '@/lib/api';
import SafeImage from '@/components/SafeImage';
import { GALLERY_SAMPLE_IMAGES } from '@/lib/images';

const categories = ['all', 'Classroom', 'Study', 'Seminar', 'Mathematics', 'Science', 'Library'];

const defaultImages = GALLERY_SAMPLE_IMAGES;

export default function GalleryPage() {
  const [dbImages, setDbImages] = useState<GalleryImage[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    async function loadImages() {
      setLoading(true);
      setError('');
      try {
        const data = await api.listGalleryImages();
        setDbImages(data);
      } catch (err: unknown) {
        console.error('Failed to load gallery images:', err);
        setError('Unable to load gallery images right now. Showing curated sample photos instead.');
      } finally {
        setLoading(false);
      }
    }
    loadImages();
  }, []);

  const displayImages = dbImages.length > 0 ? dbImages : defaultImages;

  const filteredImages = activeCategory === 'all'
    ? displayImages
    : displayImages.filter(img => img.category === activeCategory);

  return (
    <div className="bg-gradient-to-b from-slate-50 via-slate-100 to-blue-50 section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {error ? (
          <div className="mb-6 rounded-3xl bg-amber-50 border border-amber-100 p-4 text-sm text-amber-900 shadow-sm">
            {error}
          </div>
        ) : null}
        
        {/* Page Header */}
        <div className="text-center max-w-[760px] mx-auto mb-12">
          <span className="section-badge text-slate-700 bg-slate-100 px-4 py-2 rounded-full border border-slate-200">
            Campus Highlights
          </span>
          <h1 className="text-section text-slate-950 mt-6">
            Real moments from our evening classrooms and study spaces
          </h1>
          <p className="text-body-custom text-slate-600 mt-6">
            Browse student-focused learning, interactive sessions, and the quiet study atmosphere that helps our learners grow with confidence.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold font-body capitalize transition-all min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary cursor-pointer ${
                activeCategory === cat
                  ? 'bg-secondary text-white shadow-md'
                  : 'bg-card text-brand-text hover:bg-slate-100 border border-border'
              }`}
            >
              {cat === 'all' ? 'All Images' : cat}
            </button>
          ))}
        </div>

        {/* Responsive Image Grid */}
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-[330px] rounded-3xl border border-slate-200 bg-slate-100 shadow-sm animate-pulse"
              />
            ))}
          </div>
        ) : filteredImages.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 hover:shadow-2xl transition-all duration-300 group cursor-pointer bg-white"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={image.image_url}
                    alt={image.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-slate-950/85 px-4 py-4">
                    <p className="text-xxs uppercase tracking-[0.3em] text-slate-300 font-semibold font-body mb-2">
                      {image.category}
                    </p>
                    <h3 className="text-sm md:text-base font-bold text-white leading-tight mb-1">
                      {image.title}
                    </h3>
                    {image.description ? (
                      <p className="text-[11px] md:text-xs text-slate-200 leading-relaxed line-clamp-2">
                        {image.description}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="p-4 border-t border-slate-200 bg-slate-50">
                  <p className="text-xs text-slate-600 font-medium leading-relaxed line-clamp-2">
                    {image.description ?? image.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-3xl border border-border shadow-inner">
            <ImageIcon className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold font-heading text-brand-text">No Images Found</h3>
            <p className="text-muted font-body text-sm mt-1">
              There are currently no photos uploaded in this category.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
