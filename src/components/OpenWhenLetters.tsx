import { useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { openWhenLetters } from '../data/sakilaContent';
import type { OpenWhenLetter } from '../data/sakilaContent';
import { LetterModal } from './common/LetterModal';
import { PostageStamp } from './common/PostageStamp';
import { PressedFlower } from './common/PressedFlower';
import { Reveal } from './common/Reveal';
import { SectionHeading } from './common/SectionHeading';
import { WashiTape } from './common/WashiTape';
import { WaxSeal } from './common/WaxSeal';

export function OpenWhenLetters() {
  const [selectedLetter, setSelectedLetter] = useState<OpenWhenLetter | null>(null);

  return (
    <section id="open-when" className="openwhen-section">
      <div className="openwhen-section__wash" aria-hidden="true" />
      <PressedFlower variant="sprig" className="openwhen-section__flower" opacity={0.18} />

      <div className="container">
        <Reveal>
          <SectionHeading
            label="Letters for the days you need me"
            title="Open when…"
            subtitle="Five little letters for the days I can’t be there in person. Pick the one your heart needs."
            icon={<Mail size={13} />}
          />
        </Reveal>

        <div className="openwhen-grid">
          {openWhenLetters.map((letter, index) => (
            <Reveal key={letter.id} className="openwhen-cell" delay={index * 55} variant="scale">
              <button
                type="button"
                className={`openwhen-card openwhen-card--${letter.tone}`}
                onClick={() => setSelectedLetter(letter)}
                aria-label={`Open the letter for when ${letter.trigger}`}
              >
                <WashiTape
                  variant={letter.tone === 'lavender' ? 'lavender' : letter.tone === 'sage' ? 'sage' : 'cream'}
                  position={index % 2 === 0 ? 'top-left' : 'top-right'}
                  width="68px"
                />
                <span className="openwhen-card__flap" aria-hidden="true" />

                <span className="openwhen-card__top">
                  <span className="openwhen-card__label">OPEN WHEN</span>
                  <PostageStamp text={letter.stamp} subtext="WITH FRIENDSHIP" tone="cream" />
                </span>

                <span className="openwhen-card__trigger">{letter.trigger}</span>
                <span className="openwhen-card__preview">{letter.preview}</span>

                <span className="openwhen-card__foot">
                  <span className="openwhen-card__seal">
                    <WaxSeal letter="S" size="sm" tone={letter.tone === 'lavender' ? 'lavender' : 'rose'} />
                  </span>
                  <span className="openwhen-card__cta">
                    open the letter <ArrowUpRight size={14} />
                  </span>
                </span>

                <span className="openwhen-card__number" aria-hidden="true">
                  0{index + 1}
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <p className="openwhen-footnote">
            <span aria-hidden="true">✦</span>
            You never have to wait for a special occasion to ask me to stay.
            <span aria-hidden="true">✦</span>
          </p>
        </Reveal>
      </div>

      <LetterModal letter={selectedLetter} onClose={() => setSelectedLetter(null)} />
    </section>
  );
}
