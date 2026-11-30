import { ArrowDown, ArrowRight, CalendarDays, Heart, Sparkles } from 'lucide-react';
import { hero, photos, site } from '../data/sakilaContent';
import { useCountdown } from '../hooks/useCountdown';
import { PressedFlower } from './common/PressedFlower';
import { SakilaImage } from './common/SakilaImage';
import { WashiTape } from './common/WashiTape';
import { WaxSeal } from './common/WaxSeal';

function Countdown() {
  const countdown = useCountdown();

  if (countdown.isBirthday) {
    return (
      <div className="hero-countdown hero-countdown--special" role="status">
        <Sparkles size={16} />
        <span>
          <strong>Today is your day.</strong> The whole world is allowed to celebrate you.
        </span>
      </div>
    );
  }

  if (countdown.isPast) {
    return (
      <div className="hero-countdown hero-countdown--special" role="status">
        <Heart size={15} fill="currentColor" />
        <span>
          <strong>A birthday worth celebrating, always.</strong> This little keepsake stays open.
        </span>
      </div>
    );
  }

  const units = [
    { label: 'days', value: countdown.days },
    { label: 'hours', value: countdown.hours },
    { label: 'minutes', value: countdown.minutes },
    { label: 'seconds', value: countdown.seconds },
  ];

  return (
    <div className="hero-countdown" aria-label={`${countdown.targetLabel}, 1 December 2026`}>
      <span className="hero-countdown__label">
        <CalendarDays size={13} />
        {countdown.targetLabel}
      </span>
      <div className="hero-countdown__units" aria-hidden="true">
        {units.map((unit) => (
          <span className="hero-countdown__unit" key={unit.label}>
            <strong>{String(unit.value).padStart(2, '0')}</strong>
            <span>{unit.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function BirthdayHero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__wash" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />
      <PressedFlower variant="sprig" className="hero__flower hero__flower--one" opacity={0.28} />
      <PressedFlower variant="bloom" className="hero__flower hero__flower--two" opacity={0.22} />

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            {hero.eyebrow}
            <span className="eyebrow__line" aria-hidden="true" />
          </span>

          <h1 className="hero__title">
            <span>Happy</span>
            <span>Birthday,</span>
            <em>Sakila</em>
          </h1>

          <div className="hero__date-row">
            <span className="hero__date">{site.birthdayShort}</span>
            <span className="hero__date-note">{hero.dateNote}</span>
          </div>

          <p className="hero__body">{hero.body}</p>

          <div className="hero__actions">
            <a className="button button--primary" href="#spiral">
              <span>{hero.primaryCta}</span>
              <span className="button__icon" aria-hidden="true">
                <ArrowDown size={15} />
              </span>
            </a>
            <a className="text-link" href="#letter">
              {hero.secondaryCta}
              <ArrowRight size={15} />
            </a>
          </div>

          <Countdown />
        </div>

        <div className="hero__photo-stage">
          <div className="hero__halo" aria-hidden="true" />
          <div className="hero__arch">
            <WashiTape variant="cream" position="top-center" width="104px" />
            <div className="hero__arch-photo">
              <SakilaImage
                photo={photos[7]}
                eager
                sizes="(max-width: 900px) 78vw, 390px"
                alt="Sakila smiling in a pink embroidered saree"
              />
            </div>
            <div className="hero__arch-caption">
              <span>{hero.photoCaption}</span>
              <Heart size={12} fill="currentColor" />
            </div>
          </div>

          <div className="hero__mini-polaroid">
            <WashiTape variant="lavender" position="top-right" width="54px" />
            <div className="hero__mini-photo">
              <SakilaImage
                photo={photos[3]}
                sizes="(max-width: 900px) 34vw, 156px"
                alt="Sakila and her best friend standing together"
              />
            </div>
            <span>us, always</span>
          </div>

          <div className="hero__script-note">
            <span>{hero.photoNote}</span>
            <span className="hero__script-line" aria-hidden="true" />
          </div>

          <div className="hero__seal">
            <WaxSeal letter="S" size="md" tone="rose" />
          </div>

          <div className="hero__quote">
            <span className="hero__quote-mark" aria-hidden="true">
              “
            </span>
            <p>{hero.quote}</p>
          </div>
        </div>
      </div>

      <div className="container hero__bottom">
        <a className="hero__scroll" href="#spiral">
          <span className="hero__scroll-dot" aria-hidden="true" />
          keep scrolling, there’s more
        </a>
        <span className="hero__edition">a keepsake in eight photographs</span>
      </div>
    </section>
  );
}
