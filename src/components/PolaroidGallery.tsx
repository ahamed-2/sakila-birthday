import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Heart } from 'lucide-react';
import { gallery, photos } from '../data/sakilaContent';
import { PhotoLightbox } from './common/PhotoLightbox';
import { PressedFlower } from './common/PressedFlower';
import { Reveal } from './common/Reveal';
import { SakilaImage } from './common/SakilaImage';
import { SectionHeading } from './common/SectionHeading';
import { WashiTape } from './common/WashiTape';

const cardDetails = [
  { title: 'the celebration', note: 'you, under the lights', rotate: -2.6, tape: 'rose', position: 'top-left' },
  { title: 'soft skies', note: 'the prettiest thing in the field', rotate: 1.9, tape: 'sage', position: 'top-right' },
  { title: 'quiet magic', note: 'no filter needed', rotate: 2.5, tape: 'cream', position: 'top-left' },
  { title: 'us, always', note: 'two girls, one promise', rotate: -2.1, tape: 'lavender', position: 'top-right' },
  { title: 'blue-saree day', note: 'a doorstep worth remembering', rotate: 2.2, tape: 'rose', position: 'top-left' },
  { title: 'the long way home', note: 'wherever the road goes', rotate: -1.8, tape: 'cream', position: 'top-right' },
  { title: 'slow afternoons', note: 'time forgot to hurry', rotate: 1.5, tape: 'sage', position: 'top-left' },
  { title: 'that smile', note: 'keep it forever', rotate: -2.4, tape: 'lavender', position: 'top-right' },
] as const;

export function PolaroidGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-section__wash" aria-hidden="true" />
      <PressedFlower variant="sprig" className="gallery-section__flower" opacity={0.18} />

      <div className="container">
        <Reveal>
          <SectionHeading
            label={gallery.label}
            title={gallery.title}
            subtitle={gallery.subtitle}
            icon={<Heart size={12} fill="currentColor" />}
          />
        </Reveal>

        <div className="gallery-grid">
          {photos.map((photo, index) => {
            const detail = cardDetails[index];
            return (
              <Reveal
                key={photo.id}
                className="gallery-cell"
                delay={(index % 3) * 70}
                variant="scale"
              >
                <button
                  type="button"
                  className={`gallery-card gallery-card--${index + 1}`}
                  style={
                    {
                      '--rotate': `${detail.rotate}deg`,
                      '--float-delay': `${index * 0.65}s`,
                    } as CSSProperties
                  }
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View photograph: ${photo.title}`}
                >
                  <WashiTape
                    variant={detail.tape}
                    position={detail.position}
                    width={index % 2 === 0 ? '74px' : '64px'}
                  />
                  <span className="gallery-card__photo">
                    <SakilaImage
                      photo={photo}
                      sizes="(max-width: 640px) 42vw, (max-width: 1000px) 30vw, 260px"
                    />
                  </span>
                  <span className="gallery-card__caption">
                    <span className="gallery-card__title">{detail.title}</span>
                    <span className="gallery-card__note">{detail.note}</span>
                  </span>
                  <span className="gallery-card__number" aria-hidden="true">
                    {photo.number}
                  </span>
                </button>
              </Reveal>
            );
          })}

          <Reveal className="gallery-cell gallery-cell--quote" delay={120} variant="scale">
            <figure className="gallery-quote">
              <PressedFlower variant="bloom" className="gallery-quote__flower" opacity={0.4} />
              <span className="gallery-quote__mark" aria-hidden="true">
                “
              </span>
              <blockquote>{gallery.quote}</blockquote>
              <figcaption>{gallery.quoteNote}</figcaption>
              <span className="gallery-quote__sign">— always, your best friend</span>
            </figure>
          </Reveal>
        </div>
      </div>

      <PhotoLightbox
        photos={photos}
        currentIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onNavigate={setSelectedIndex}
      />
    </section>
  );
}
