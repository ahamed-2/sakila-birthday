import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { SakilaPhoto } from '../../data/sakilaContent';

interface PhotoLightboxProps {
  photos: SakilaPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/**
 * Accessible full-screen photo viewer shared by the spiral and gallery.
 * Arrow keys move between photographs; Escape closes the viewer.
 */
export function PhotoLightbox({ photos, currentIndex, onClose, onNavigate }: PhotoLightboxProps) {
  const isOpen = currentIndex !== null;
  const photo = isOpen ? photos[currentIndex] : null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const goPrevious = useCallback(() => {
    if (currentIndex === null) return;
    onNavigate(currentIndex > 0 ? currentIndex - 1 : photos.length - 1);
  }, [currentIndex, onNavigate, photos.length]);

  const goNext = useCallback(() => {
    if (currentIndex === null) return;
    onNavigate(currentIndex < photos.length - 1 ? currentIndex + 1 : 0);
  }, [currentIndex, onNavigate, photos.length]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      previousFocus.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, goPrevious, goNext]);

  if (!isOpen || !photo) return null;

  return (
    <div
      className="photo-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${photo.title}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="photo-lightbox__topbar">
        <span className="photo-lightbox__counter">
          {String(currentIndex + 1).padStart(2, '0')} <span>/</span>{' '}
          {String(photos.length).padStart(2, '0')}
        </span>
        <span className="photo-lightbox__toplabel">a memory, kept</span>
        <button
          ref={closeRef}
          type="button"
          className="photo-lightbox__icon-button"
          onClick={onClose}
          aria-label="Close photo viewer"
        >
          <X size={20} />
        </button>
      </div>

      <div className="photo-lightbox__stage">
        <button
          type="button"
          className="photo-lightbox__nav photo-lightbox__nav--prev"
          onClick={goPrevious}
          aria-label="Previous photograph"
        >
          <ChevronLeft size={22} />
        </button>

        <figure className="photo-lightbox__frame" key={photo.id}>
          <div className="photo-lightbox__image-wrap">
            <img
              src={photo.image}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              style={{ objectPosition: photo.focal }}
            />
          </div>
          <figcaption>
            <span className="photo-lightbox__number">{photo.number}</span>
            <span className="photo-lightbox__caption">{photo.title}</span>
            <span className="photo-lightbox__note">{photo.note}</span>
            <a
              className="photo-lightbox__original"
              href={photo.original}
              target="_blank"
              rel="noreferrer"
            >
              View original <ExternalLink size={12} />
            </a>
          </figcaption>
        </figure>

        <button
          type="button"
          className="photo-lightbox__nav photo-lightbox__nav--next"
          onClick={goNext}
          aria-label="Next photograph"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <p className="photo-lightbox__hint">Use ← → to browse · Esc to close</p>
    </div>
  );
}
