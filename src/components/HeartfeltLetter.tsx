import { Feather, Heart } from 'lucide-react';
import { getPhoto, letter, site } from '../data/sakilaContent';
import { PressedFlower } from './common/PressedFlower';
import { PostageStamp } from './common/PostageStamp';
import { Reveal } from './common/Reveal';
import { SakilaImage } from './common/SakilaImage';
import { SectionHeading } from './common/SectionHeading';
import { WashiTape } from './common/WashiTape';
import { WaxSeal } from './common/WaxSeal';

export function HeartfeltLetter() {
  const photo = getPhoto(letter.photoId);

  return (
    <section id="letter" className="letter-section">
      <div className="letter-section__wash" aria-hidden="true" />
      <PressedFlower variant="branch" className="letter-section__flower" opacity={0.18} />

      <div className="container">
        <Reveal>
          <SectionHeading
            label={letter.label}
            title={letter.title}
            subtitle={letter.subtitle}
            icon={<Feather size={13} />}
          />
        </Reveal>

        <div className="letter-layout">
          <Reveal variant="left" className="letter-side">
            <div className="letter-side__photo">
              <WashiTape variant="cream" position="top-left" width="86px" />
              <div className="letter-side__photo-inner">
                <SakilaImage
                  photo={photo}
                  sizes="(max-width: 900px) 82vw, 340px"
                  alt="Sakila in a green saree beneath festival lights"
                />
              </div>
              <span className="letter-side__caption">the girl who feels like home</span>
            </div>

            <blockquote className="letter-side__quote">
              <span className="letter-side__quote-mark" aria-hidden="true">
                “
              </span>
              You are the kind of friend who makes life feel less like a race and more like a long
              walk home.
            </blockquote>

            <div className="letter-side__stamp">
              <PostageStamp text="WITH FRIENDSHIP" subtext="01.12.26" tone="lavender" />
              <span className="letter-side__stamp-note">delivered by hand, kept forever</span>
            </div>

            <PressedFlower variant="bloom" className="letter-side__flower" opacity={0.3} />
          </Reveal>

          <Reveal variant="right" className="letter-paper-wrap" delay={80}>
            <article className="letter-paper">
              <WashiTape variant="lavender" position="top-center" width="128px" />
              <div className="letter-paper__head">
                <div>
                  <span className="letter-paper__kicker">A LETTER FROM YOUR BEST FRIEND</span>
                  <span className="letter-paper__date">{letter.date}</span>
                </div>
                <PostageStamp text="FOR SAKILA" subtext="SEALED WITH FRIENDSHIP" tone="rose" />
              </div>

              <h3 className="letter-paper__salutation">{letter.salutation}</h3>

              <div className="letter-paper__body">
                {letter.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="letter-paper__closing">
                <div>
                  <p className="letter-paper__closing-line">{letter.closing}</p>
                  <p className="letter-paper__signature">{letter.signature}</p>
                  <span className="letter-paper__signature-note">{site.signature}</span>
                </div>
                <WaxSeal letter="S" size="lg" tone="rose" label="Sakila wax seal" />
              </div>

              <p className="letter-paper__ps">
                <Heart size={12} fill="currentColor" />
                {letter.ps}
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
