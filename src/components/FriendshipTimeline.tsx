import { Heart } from 'lucide-react';
import { getPhoto, timeline } from '../data/sakilaContent';
import { PressedFlower } from './common/PressedFlower';
import { Reveal } from './common/Reveal';
import { SakilaImage } from './common/SakilaImage';
import { SectionHeading } from './common/SectionHeading';
import { WashiTape } from './common/WashiTape';

export function FriendshipTimeline() {
  return (
    <section id="timeline" className="timeline-section">
      <div className="timeline-section__wash" aria-hidden="true" />
      <PressedFlower variant="branch" className="timeline-section__flower" opacity={0.2} />

      <div className="container">
        <Reveal>
          <SectionHeading
            label="Our little timeline"
            title="The story we didn’t plan"
            subtitle="No grand milestones. Just a hundred small moments that somehow became my favourite chapters."
            icon={<Heart size={12} fill="currentColor" />}
          />
        </Reveal>

        <div className="timeline">
          <span className="timeline__line" aria-hidden="true" />

          {timeline.map((entry, index) => {
            const photo = getPhoto(entry.photoId);
            const isRight = index % 2 === 1;

            return (
              <article
                key={entry.id}
                className={`timeline-entry ${isRight ? 'is-right' : ''}`}
              >
                <Reveal
                  className="timeline-entry__photo-wrap"
                  variant={isRight ? 'right' : 'left'}
                >
                  <div className="timeline-photo">
                    <WashiTape
                      variant={isRight ? 'lavender' : 'rose'}
                      position={isRight ? 'top-right' : 'top-left'}
                      width="72px"
                    />
                    <div className="timeline-photo__image">
                      <SakilaImage
                        photo={photo}
                        sizes="(max-width: 800px) 78vw, 340px"
                      />
                    </div>
                    <div className="timeline-photo__caption">
                      <span>{entry.number}</span>
                      <span>{photo.title}</span>
                    </div>
                  </div>
                </Reveal>

                <div className="timeline-entry__marker" aria-hidden="true">
                  <span>{entry.number}</span>
                </div>

                <Reveal
                  className="timeline-entry__copy"
                  variant={isRight ? 'left' : 'right'}
                  delay={90}
                >
                  <span className="timeline-entry__chapter">{entry.chapter}</span>
                  <h3 className="timeline-entry__title">{entry.title}</h3>
                  <p className="timeline-entry__text">{entry.text}</p>
                  <p className="timeline-entry__hand">{entry.handwritten}</p>
                </Reveal>
              </article>
            );
          })}
        </div>

        <Reveal delay={80}>
          <div className="timeline__end">
            <PressedFlower variant="flourish" className="timeline__end-flourish" opacity={0.5} />
            <p>And the best part? We’re still writing it.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
