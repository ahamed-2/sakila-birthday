import type { CSSProperties } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { friendshipNotes } from '../data/sakilaContent';
import { PressedFlower } from './common/PressedFlower';
import { Reveal } from './common/Reveal';
import { SectionHeading } from './common/SectionHeading';
import { WashiTape } from './common/WashiTape';

export function FriendshipNotes() {
  return (
    <section id="notes" className="notes-section">
      <div className="notes-section__wash" aria-hidden="true" />
      <div className="notes-section__dots" aria-hidden="true" />

      <div className="container">
        <Reveal>
          <SectionHeading
            label="Little notes for your mirror"
            title="Things I hope you never forget"
            subtitle="Tiny reminders for the ordinary mornings, the difficult afternoons, and every day in between."
            icon={<Sparkles size={13} />}
          />
        </Reveal>

        <div className="notes-grid">
          {friendshipNotes.map((note, index) => (
            <Reveal key={note.id} className="notes-cell" delay={(index % 4) * 55} variant="up">
              <article
                className={`friendship-note friendship-note--${note.tone}`}
                style={
                  {
                    '--rotate': `${note.rotation}deg`,
                    '--note-delay': `${index * 0.4}s`,
                  } as CSSProperties
                }
              >
                <WashiTape
                  variant={note.tone === 'lavender' ? 'lavender' : note.tone === 'sage' ? 'sage' : 'cream'}
                  position={index % 2 === 0 ? 'top-left' : 'top-right'}
                  width="58px"
                />
                <span className="friendship-note__label">{note.label}</span>
                <p className="friendship-note__text">{note.text}</p>
                <span className="friendship-note__sign">
                  <span className="friendship-note__line" aria-hidden="true" />
                  from me, to you
                  <Heart size={10} fill="currentColor" />
                </span>
                <PressedFlower
                  variant={index % 3 === 0 ? 'bloom' : 'sprig'}
                  className="friendship-note__flower"
                  opacity={0.14}
                />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <p className="notes-footnote">
            <span className="notes-footnote__line" aria-hidden="true" />
            Keep the ones that feel true. Read them again on the days you forget.
            <span className="notes-footnote__line" aria-hidden="true" />
          </p>
        </Reveal>
      </div>
    </section>
  );
}
