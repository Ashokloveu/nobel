import React, { useState } from 'react';
import { Image, Tag, Calendar, Maximize2 } from 'lucide-react';
import { PageId } from '../types';
import { GALLERY_ITEMS } from '../data/mockData';

interface GalleryPageProps {
  onOpenLightbox: (index: number) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenLightbox }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'Campus', 'Labs', 'Awards', 'Activities', 'Events'];

  const filteredImages = GALLERY_ITEMS.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  return (
    <div className="w-full bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <section className="bg-[#091b36] text-white py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest font-mono">
              Visual Memories
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display">
              Campus Photo Gallery
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Snapshots of academic life, modern laboratories, award ceremonies, hackathons, and cultural festivities at Nobel Multiple College.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#091b36] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat === 'all' ? 'All Photographs' : cat}
              </button>
            ))}
          </div>

          {/* Grid with Lightbox Triggers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredImages.map((item, idx) => {
              const originalIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);

              return (
                <div
                  key={item.id}
                  onClick={() => onOpenLightbox(originalIndex >= 0 ? originalIndex : idx)}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg">
                        <Maximize2 className="w-5 h-5" />
                      </div>
                    </div>
                    <div className="absolute top-2.5 right-2.5 bg-slate-900/80 text-white font-bold text-[10px] px-2 py-0.5 rounded backdrop-blur-sm">
                      {item.category}
                    </div>
                  </div>

                  <div className="p-4 space-y-1">
                    <h3 className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-blue-900 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
};
