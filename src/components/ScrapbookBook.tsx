import { useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Feather, Heart } from 'lucide-react';
import { getPhoto, scrapbook } from '../data/sakilaContent';
import type { BookPageContent, BookSpread } from '../data/sakilaContent';
import { PressedFlower } from './common/PressedFlower';
import { Reveal } from './common/Reveal';
import { SakilaImage } from './common/SakilaImage';
import { SectionHeading } from './common/SectionHeading';
import { WashiTape } from './common/WashiTape';
import { WaxSeal } from './common/WaxSeal';

type TurnDirection = 'next' | 'prev';

interface BookPageProps {
  page: BookPageContent;
  spread: BookSpread;
  side: 'left' | 'right';
}

function BookPage({ page, spread, side }: BookPageProps) {
  const photo = getPhoto(page.photoId);
  const pageNumber = side === 'left' ? spread.pageNumbers[0] : spread.pageNumbers[1];

  return (
    <article className={`book-page book-page--${side}`}>
      <div className="book-page__texture" aria-hidden="true" />
      <WashiTape
        variant={side === 'left' ? 'rose' : 'lavender'}
        position={side === 'left' ? 'top-left' : 'top-right'}
        width="76px"
      />
      <span className="book-page__page-number" aria-hidden="true">
        {pageNumber}
      </span>

      {side === 'left' ? (
        <>
          <span className="book-page__chapter">{spread.chapter}</span>
          <h3 className="book-page__title">{spread.title}</h3>

          <figure className="book-page__photo">
            <div className="book-page__photo-inner">
              <SakilaImage photo={photo} sizes="(max-width: 800px) 86vw, 340px" />
            </div>
            <figcaption>{page.caption}</figcaption>
          </figure>

          <p className="book-page__hand">{page.handwritten}</p>
          <span className="book-page__doodle" aria-hidden="true">
            ✦
          </span>
        </>
      ) : (
        <>
          <span className="book-page__label">{page.label}</span>

          <figure className="book-page__photo book-page__photo--small">
            <div className="book-page__photo-inner">
              <SakilaImage photo={photo} sizes="(max-width: 800px) 60vw, 230px" />
            </div>
            <figcaption>{page.caption}</figcaption>
          </figure>

          <p className="book-page__note">{spread.note}</p>

          <blockquote className="book-page__quote">
            <span aria-hidden="true">“</span>
            {spread.quote}
          </blockquote>

          <div className="book-page__foot">
            <p className="book-page__hand book-page__hand--small">{page.handwritten}</p>
            <WaxSeal letter="S" size="sm" tone={side === 'right' ? 'rose' : 'gold'} />
          </div>

          <span className="book-page__icon" aria-hidden="true">
            <Heart size={15} fill="currentColor" />
          </span>
        </>
      )}

      <PressedFlower
        variant={side === 'left' ? 'sprig' : 'bloom'}
        className="book-page__flower"
        opacity={0.16}
      />
    </article>
  );
}

export function ScrapbookBook() {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [turn, setTurn] = useState<TurnDirection | null>(null);
  const timerRef = useRef<number | null>(null);
  const spread = scrapbook.spreads[spreadIndex];

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const goTo = (direction: TurnDirection, targetIndex?: number) => {
    if (turn) return;
    const total = scrapbook.spreads.length;
    const nextIndex =
      targetIndex ??
      (direction === 'next' ? (spreadIndex + 1) % total : (spreadIndex - 1 + total) % total);

    if (nextIndex === spreadIndex) return;

    setTurn(direction);
    timerRef.current = window.setTimeout(() => {
      setSpreadIndex(nextIndex);
      setTurn(null);
    }, 500);
  };

  return (
    <section id="scrapbook" className="book-section">
      <div className="book-section__wash" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <SectionHeading
            label={scrapbook.label}
            title={scrapbook.title}
            subtitle={scrapbook.subtitle}
            icon={<BookOpen size={13} />}
          />
        </Reveal>

        <Reveal variant="scale" delay={100}>
          <div
            className="book-stage"
            tabIndex={0}
            role="group"
            aria-roledescription="interactive scrapbook"
            aria-label={`Scrapbook spread ${spreadIndex + 1} of ${scrapbook.spreads.length}`}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') {
                event.preventDefault();
                goTo('next');
              } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                goTo('prev');
              }
            }}
          >
            <div className="book">
              <div className="book__page-wrap book__page-wrap--left">
                <BookPage page={spread.left} spread={spread} side="left" />
              </div>

              <div className="book__spine" aria-hidden="true">
                {Array.from({ length: 7 }).map((_, index) => (
                  <span key={index} />
                ))}
              </div>

              <div className="book__page-wrap book__page-wrap--right">
                <BookPage page={spread.right} spread={spread} side="right" />
              </div>

              {turn && <div className={`book__turn book__turn--${turn}`} aria-hidden="true" />}
            </div>
          </div>

          <div className="book-controls">
            <button
              type="button"
              className="book-control"
              onClick={() => goTo('prev')}
              disabled={Boolean(turn)}
              aria-label="Previous scrapbook spread"
            >
              <ChevronLeft size={17} />
              <span>Previous</span>
            </button>

            <div className="book-progress">
              <span className="book-progress__chapter">
                {spread.chapter} <span>·</span> {spreadIndex + 1} / {scrapbook.spreads.length}
              </span>
              <div className="book-progress__dots" aria-label="Scrapbook spreads">
                {scrapbook.spreads.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`book-progress__dot ${index === spreadIndex ? 'is-active' : ''}`}
                    onClick={() => goTo(index > spreadIndex ? 'next' : 'prev', index)}
                    aria-label={`Go to ${item.chapter}: ${item.title}`}
                    aria-current={index === spreadIndex ? 'page' : undefined}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              className="book-control"
              onClick={() => goTo('next')}
              disabled={Boolean(turn)}
              aria-label="Next scrapbook spread"
            >
              <span>Next</span>
              <ChevronRight size={17} />
            </button>
          </div>

          <p className="sr-only" aria-live="polite">
            {spread.chapter}: {spread.title}
          </p>

          <div className="book-footnote">
            <Feather size={14} />
            <span>Some pages are worth reading twice.</span>
            <span className="book-footnote__hint">Use ← → or tap the page controls</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
