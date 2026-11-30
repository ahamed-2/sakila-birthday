import { useEffect, useRef } from 'react';
import { Heart, X } from 'lucide-react';
import type { OpenWhenLetter } from '../../data/sakilaContent';
import { WaxSeal } from './WaxSeal';
import { PostageStamp } from './PostageStamp';
import { WashiTape } from './WashiTape';

interface LetterModalProps {
  letter: OpenWhenLetter | null;
  onClose: () => void;
}

export function LetterModal({ letter, onClose }: LetterModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!letter) return;

    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus.current?.focus();
    };
  }, [letter, onClose]);

  if (!letter) return null;

  return (
    <div
      className="letter-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="open-when-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article className={`letter-modal__paper letter-modal__paper--${letter.tone}`}>
        <WashiTape variant="cream" position="top-center" width="132px" />
        <button
          ref={closeRef}
          type="button"
          className="letter-modal__close"
          onClick={onClose}
          aria-label="Close this letter"
        >
          <X size={18} />
        </button>

        <div className="letter-modal__head">
          <div>
            <span className="letter-modal__kicker">OPEN WHEN</span>
            <h3 id="open-when-title" className="letter-modal__title">
              {letter.trigger}
            </h3>
          </div>
          <PostageStamp text={letter.stamp} subtext="WITH FRIENDSHIP" tone="rose" />
        </div>

        <div className="letter-modal__rule" aria-hidden="true" />

        <div className="letter-modal__body">
          {letter.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="letter-modal__foot">
          <div>
            <p className="letter-modal__closing">With all my friendship,</p>
            <p className="letter-modal__signature">{letter.signature}</p>
          </div>
          <WaxSeal letter="S" size="md" tone="rose" label="Sakila wax seal" />
        </div>

        <p className="letter-modal__ps">
          <Heart size={12} fill="currentColor" /> Keep this letter for the days you need it. I’ll
          always mean every word.
        </p>
      </article>
    </div>
  );
}
