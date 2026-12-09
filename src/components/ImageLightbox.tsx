import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Calendar, Tag } from 'lucide-react';
import { GalleryImage } from '../types';

interface ImageLightboxProps {
  images: GalleryImage[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  images,
  currentIndex,
  isOpen,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !images[currentIndex]) return null;

  const currentImage = images[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-amber-400 p-2 rounded-full bg-slate-800/80 hover:bg-slate-800 transition-colors z-50"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev button */}
      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-amber-400 p-2.5 rounded-full bg-slate-800/80 hover:bg-slate-800 transition-colors z-50"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next button */}
      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-amber-400 p-2.5 rounded-full bg-slate-800/80 hover:bg-slate-800 transition-colors z-50"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Image and Caption Card */}
      <div className="max-w-4xl w-full flex flex-col items-center">
        <div className="relative rounded-xl overflow-hidden shadow-2xl bg-black max-h-[75vh] flex items-center justify-center">
          <img
            src={currentImage.image}
            alt={currentImage.title}
            className="max-h-[70vh] w-auto max-w-full object-contain select-none"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Caption */}
        <div className="mt-4 bg-slate-900/90 border border-slate-800 text-white p-4 rounded-xl max-w-2xl w-full text-center space-y-1">
          <div className="flex items-center justify-center gap-3 text-xs text-amber-400 font-semibold mb-1">
            <span className="flex items-center gap-1">
              <Tag className="w-3.5 h-3.5" />
              <span>{currentImage.category}</span>
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1 text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              <span>{currentImage.date}</span>
            </span>
            <span>&bull;</span>
            <span className="text-slate-400">{currentIndex + 1} of {images.length}</span>
          </div>
          <h3 className="font-bold text-base text-white">{currentImage.title}</h3>
          <p className="text-xs text-slate-300">{currentImage.description}</p>
        </div>
      </div>
    </div>
  );
};
