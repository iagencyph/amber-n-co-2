import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  const current = images[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-[100] bg-foreground/95 backdrop-blur-xl flex items-center justify-center"
        onClick={onClose}
      >
        {/* Close */}
        <button
          className="absolute top-6 right-6 text-background/60 hover:text-background transition-colors z-10"
          onClick={onClose}
        >
          <X size={24} strokeWidth={1} />
        </button>

        {/* Counter */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 font-body text-[10px] tracking-[0.2em] uppercase text-background/40">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Prev */}
        {images.length > 1 && (
          <button
            className="absolute left-4 md:left-8 text-background/40 hover:text-background transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
          >
            <ChevronLeft size={36} strokeWidth={1} />
          </button>
        )}

        {/* Image */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-2xl max-h-[80vh] mx-12"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={current.img}
            alt={current.name}
            className="max-w-full max-h-[75vh] object-contain"
          />
          <div className="mt-5 text-center">
            <p className="font-heading text-2xl font-light text-background">{current.name}</p>
            <p className="font-body text-xs tracking-wide text-background/40 mt-1">{current.detail}</p>
            {current.price && <p className="font-heading text-xl text-primary mt-2">{current.price}</p>}
          </div>
        </motion.div>

        {/* Next */}
        {images.length > 1 && (
          <button
            className="absolute right-4 md:right-8 text-background/40 hover:text-background transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); onNext(); }}
          >
            <ChevronRight size={36} strokeWidth={1} />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}