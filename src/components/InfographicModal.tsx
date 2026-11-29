import { useEffect, useState } from 'react';
import { ExternalLink, X, ZoomIn, ZoomOut } from 'lucide-react';
import { RoadmapContent } from '../data/roadmapData';

interface InfographicModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: RoadmapContent['infographic'];
}

export function InfographicModal({ isOpen, onClose, content }: InfographicModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setZoomed(false);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-stone-950/92 text-stone-100"
      role="dialog"
      aria-modal="true"
      aria-label={content.imageAlt}
    >
      <div className="flex items-center justify-between gap-4 border-b border-stone-800 px-4 py-3 sm:px-6">
        <div className="min-w-0 truncate text-sm font-medium text-stone-300">
          {content.figureLabel}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoomed((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs font-medium text-stone-100 transition-colors hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 whitespace-nowrap shrink-0"
          >
            {zoomed ? (
              <>
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
                <span>{content.toggleZoomOut}</span>
              </>
            ) : (
              <>
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
                <span>{content.toggleZoomIn}</span>
              </>
            )}
          </button>
          <a
            href={content.imagePath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[40px] items-center gap-2 rounded-md border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs font-medium text-stone-100 transition-colors hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 whitespace-nowrap shrink-0"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>{content.downloadLabel}</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label={content.closeModal}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-900 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 whitespace-nowrap shrink-0"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>{content.closeModal}</span>
          </button>
        </div>
      </div>

      <div
        className="flex-1 overflow-auto p-4 sm:p-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        <div className="mx-auto flex min-h-full items-center justify-center">
          <img
            src={content.imagePath}
            alt={content.imageAlt}
            referrerPolicy="no-referrer"
            onClick={() => setZoomed((prev) => !prev)}
            className={
              zoomed
                ? 'h-auto w-auto max-w-none cursor-zoom-out rounded-lg shadow-2xl'
                : 'max-h-[85vh] w-auto max-w-full cursor-zoom-in rounded-lg object-contain shadow-2xl'
            }
          />
        </div>
      </div>
    </div>
  );
}
