import { useState } from 'react';
import type { CSSProperties } from 'react';
import confetti from 'canvas-confetti';
import { Gift, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { finalSurprise, photos, site } from '../data/sakilaContent';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { PressedFlower } from './common/PressedFlower';
import { Reveal } from './common/Reveal';
import { SakilaImage } from './common/SakilaImage';
import { WaxSeal } from './common/WaxSeal';

const petalPositions = [
  { left: '8%', top: '18%', delay: '0s', duration: '12s', size: 7 },
  { left: '18%', top: '68%', delay: '2s', duration: '16s', size: 5 },
  { left: '32%', top: '30%', delay: '4s', duration: '14s', size: 6 },
  { left: '68%', top: '22%', delay: '1s', duration: '18s', size: 5 },
  { left: '82%', top: '58%', delay: '3s', duration: '13s', size: 8 },
  { left: '91%', top: '32%', delay: '5s', duration: '17s', size: 5 },
  { left: '52%', top: '82%', delay: '2.5s', duration: '15s', size: 6 },
];

export function FinalSurprise() {
  const reducedMotion = usePrefersReducedMotion();
  const [opened, setOpened] = useState(false);
  const [wished, setWished] = useState(false);

  const celebrate = (origin: { x: number; y: number }, particleCount = 90) => {
    if (reducedMotion) return;
    confetti({
      particleCount,
      spread: 90,
      startVelocity: 38,
      origin,
      colors: ['#f6e7d8', '#d9b7bf', '#b97484', '#cbb7d8', '#c7a86b'],
      ticks: 280,
      gravity: 0.85,
      scalar: 0.9,
      disableForReducedMotion: true,
    });
  };

  const handleOpen = () => {
    setOpened(true);
    celebrate({ x: 0.5, y: 0.62 }, 110);
    window.setTimeout(() => celebrate({ x: 0.2, y: 0.7 }, 55), 220);
    window.setTimeout(() => celebrate({ x: 0.8, y: 0.7 }, 55), 320);
  };

  const handleWish = () => {
    setWished(true);
    celebrate({ x: 0.5, y: 0.58 }, 70);
  };

  return (
    <section id="final" className={`final-section ${opened ? 'is-opened' : ''}`}>
      <div className="final-section__wash" aria-hidden="true" />
      <div className="final-section__petals" aria-hidden="true">
        {petalPositions.map((petal, index) => (
          <span
            key={index}
            className="final-section__petal"
            style={
              {
                left: petal.left,
                top: petal.top,
                width: petal.size,
                height: petal.size * 1.6,
                animationDelay: petal.delay,
                animationDuration: petal.duration,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <PressedFlower variant="branch" className="final-section__flower final-section__flower--left" opacity={0.22} />
      <PressedFlower variant="bloom" className="final-section__flower final-section__flower--right" opacity={0.18} />

      <div className="container final-section__inner">
        {!opened ? (
          <Reveal variant="scale">
            <div className="final-gift">
              <span className="final-gift__eyebrow">
                <Sparkles size={13} />
                {finalSurprise.eyebrow}
              </span>
              <h2 className="final-gift__title">{finalSurprise.closedTitle}</h2>
              <p className="final-gift__body">{finalSurprise.closedBody}</p>

              <button
                type="button"
                className="gift-box"
                onClick={handleOpen}
                aria-label="Open the final birthday surprise"
              >
                <span className="gift-box__lid" aria-hidden="true">
                  <span className="gift-box__bow" />
                  <span className="gift-box__bow gift-box__bow--left" />
                  <span className="gift-box__bow gift-box__bow--right" />
                </span>
                <span className="gift-box__body" aria-hidden="true">
                  <span className="gift-box__ribbon gift-box__ribbon--v" />
                  <span className="gift-box__ribbon gift-box__ribbon--h" />
                  <WaxSeal letter="S" size="md" tone="gold" className="gift-box__seal" />
                </span>
                <span className="gift-box__label">
                  <Gift size={14} />
                  {finalSurprise.openLabel}
                </span>
              </button>

              <span className="final-gift__hint">one last little moment, just for you</span>
            </div>
          </Reveal>
        ) : (
          <div className="final-reveal">
            <Reveal>
              <span className="final-reveal__eyebrow">
                <Heart size={12} fill="currentColor" />
                {finalSurprise.revealedEyebrow}
                <Heart size={12} fill="currentColor" />
              </span>
              <h2 className="final-reveal__title">{finalSurprise.revealedTitle}</h2>
              <p className="final-reveal__body">{finalSurprise.revealedBody}</p>
            </Reveal>

            <Reveal delay={120}>
              <div className="final-strip" aria-label="Our eight favourite photographs">
                {photos.map((photo, index) => (
                  <figure
                    className="final-strip__photo"
                    key={photo.id}
                    style={
                      {
                        '--rotate': `${index % 2 === 0 ? -2.2 : 2.1}deg`,
                        '--delay': `${index * 0.08}s`,
                      } as CSSProperties
                    }
                  >
                    <span className="final-strip__image">
                      <SakilaImage
                        photo={photo}
                        sizes="(max-width: 640px) 28vw, 120px"
                        alt={photo.alt}
                      />
                    </span>
                    <figcaption>{photo.number}</figcaption>
                  </figure>
                ))}
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="final-actions">
                <button
                  type="button"
                  className={`button button--wish ${wished ? 'is-wished' : ''}`}
                  onClick={handleWish}
                  aria-pressed={wished}
                >
                  <Sparkles size={16} />
                  {wished ? 'Wish made' : finalSurprise.wishLabel}
                </button>
                <a className="final-replay" href="#welcome">
                  <RotateCcw size={13} />
                  {finalSurprise.replay}
                </a>
              </div>
              {wished && (
                <p className="final-wish" role="status">
                  {finalSurprise.wishMessage}
                </p>
              )}
            </Reveal>

            <Reveal delay={220}>
              <p className="final-reveal__signature">{finalSurprise.signature}</p>
              <p className="final-reveal__date">{site.birthdayDate}</p>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
