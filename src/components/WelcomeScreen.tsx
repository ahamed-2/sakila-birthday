import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import confetti from 'canvas-confetti';
import { ArrowDown, Heart, Sparkles } from 'lucide-react';
import { photos, site, welcome } from '../data/sakilaContent';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { PressedFlower } from './common/PressedFlower';
import { PostageStamp } from './common/PostageStamp';
import { SakilaImage } from './common/SakilaImage';
import { WashiTape } from './common/WashiTape';
import { WaxSeal } from './common/WaxSeal';

interface WelcomeScreenProps {
  onOpen: () => void;
}

const petals = [
  { x: '6%', y: '18%', size: 11, delay: '0s', duration: '14s', rotate: 12 },
  { x: '14%', y: '64%', size: 8, delay: '2.1s', duration: '18s', rotate: -28 },
  { x: '23%', y: '30%', size: 6, delay: '4.4s', duration: '16s', rotate: 52 },
  { x: '78%', y: '14%', size: 9, delay: '1.2s', duration: '19s', rotate: 8 },
  { x: '89%', y: '48%', size: 12, delay: '3.6s', duration: '15s', rotate: -14 },
  { x: '70%', y: '76%', size: 7, delay: '5.1s', duration: '17s', rotate: 40 },
  { x: '42%', y: '84%', size: 6, delay: '0.7s', duration: '20s', rotate: -50 },
  { x: '58%', y: '8%', size: 7, delay: '2.8s', duration: '13s', rotate: 24 },
];

export function WelcomeScreen({ onOpen }: WelcomeScreenProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [isOpening, setIsOpening] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    if (!reducedMotion) {
      confetti({
        particleCount: 80,
        spread: 78,
        startVelocity: 32,
        origin: { x: 0.5, y: 0.64 },
        colors: ['#a85d6c', '#d9c1c7', '#fff8f1', '#cbb7d8', '#c7a86b', '#aab7a2'],
        ticks: 260,
        gravity: 0.85,
        scalar: 0.9,
        disableForReducedMotion: true,
      });
      window.setTimeout(() => {
        confetti({
          particleCount: 42,
          spread: 100,
          startVelocity: 24,
          origin: { x: 0.18, y: 0.7 },
          colors: ['#a85d6c', '#d9c1c7', '#fff8f1', '#cbb7d8', '#c7a86b'],
          ticks: 220,
          gravity: 0.8,
          scalar: 0.7,
          disableForReducedMotion: true,
        });
      }, 220);
    }

    timerRef.current = window.setTimeout(onOpen, reducedMotion ? 0 : 620);
  };

  return (
    <section id="welcome" className={`welcome ${isOpening ? 'is-opening' : ''}`}>
      <div className="welcome__wash" aria-hidden="true" />
      <div className="welcome__petals" aria-hidden="true">
        {petals.map((petal, index) => (
          <span
            key={index}
            className="welcome__petal"
            style={
              {
                left: petal.x,
                top: petal.y,
                width: petal.size,
                height: petal.size * 1.5,
                animationDelay: petal.delay,
                animationDuration: petal.duration,
                '--petal-rotate': `${petal.rotate}deg`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="welcome__inner">
        <header className="welcome__topline">
          <div className="welcome__brand">
            <span className="welcome__monogram" aria-hidden="true">
              S
            </span>
            <span>
              <strong>a birthday keepsake</strong>
              <em>for the loveliest friend</em>
            </span>
          </div>
          <span className="welcome__date">{site.birthdayShort}</span>
        </header>

        <div className="welcome__layout">
          <div className="welcome__copy">
            <span className="eyebrow">
              <Sparkles size={13} />
              {welcome.eyebrow}
            </span>
            <p className="welcome__title">
              For <em>Sakila</em>,
            </p>
            <p className="welcome__script">{welcome.script}</p>
            <p className="welcome__body">{welcome.body}</p>

            <div className="welcome__actions">
              <button
                type="button"
                className="button button--primary welcome__button"
                onClick={handleOpen}
              >
                <span>{welcome.button}</span>
                <span className="button__icon" aria-hidden="true">
                  <ArrowDown size={15} />
                </span>
              </button>
              <span className="welcome__note">{welcome.note}</span>
            </div>

            <div className="welcome__signature">
              <span className="welcome__signature-line" />
              <span>{site.signature}</span>
              <Heart size={12} fill="currentColor" />
            </div>
          </div>

          <div className="welcome__envelope-stage">
            <PressedFlower variant="branch" className="welcome__flower welcome__flower--left" opacity={0.42} />
            <PressedFlower variant="bloom" className="welcome__flower welcome__flower--right" opacity={0.34} />

            <div className="welcome__peek-polaroid">
              <WashiTape variant="lavender" position="top-left" width="64px" />
              <div className="welcome__peek-photo">
                <SakilaImage
                  photo={photos[2]}
                  eager
                  sizes="(max-width: 900px) 46vw, 220px"
                  alt="Sakila standing quietly in a sunlit field"
                />
              </div>
              <span>a memory inside</span>
            </div>

            <div className="envelope" aria-hidden="true">
              <div className="envelope__flap" />
              <div className="envelope__front">
                <PostageStamp text="FOR SAKILA" subtext="WITH FRIENDSHIP" tone="rose" className="envelope__stamp" />
                <span className="envelope__to">{welcome.envelopeTo}</span>
                <span className="envelope__name">{welcome.envelopeName}</span>
                <span className="envelope__note">{welcome.envelopeNote}</span>
              </div>
              <WaxSeal letter="S" size="lg" tone="rose" className="envelope__seal" />
              <WashiTape variant="cream" position="top-left" width="88px" />
            </div>

            <p className="welcome__sealed">
              <span className="welcome__sealed-line" />
              {welcome.sealed}
              <span className="welcome__sealed-line" />
            </p>
          </div>
        </div>

        <footer className="welcome__bottom">
          <span className="welcome__scroll-cue">
            <span className="welcome__scroll-line" aria-hidden="true" />
            scroll gently
          </span>
          <span>{welcome.bottom}</span>
          <span className="welcome__edition">no. 01 · a keepsake</span>
        </footer>
      </div>
    </section>
  );
}
