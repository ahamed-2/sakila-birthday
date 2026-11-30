import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { BirthdayHero } from './components/BirthdayHero';
import { FinalSurprise } from './components/FinalSurprise';
import { FriendshipNotes } from './components/FriendshipNotes';
import { FriendshipTimeline } from './components/FriendshipTimeline';
import { HeartfeltLetter } from './components/HeartfeltLetter';
import { OpenWhenLetters } from './components/OpenWhenLetters';
import { PhotoSpiral } from './components/PhotoSpiral';
import { PolaroidGallery } from './components/PolaroidGallery';
import { ScrapbookBook } from './components/ScrapbookBook';
import { ScrollProgress } from './components/ScrollProgress';
import { SiteNav } from './components/SiteNav';
import { WelcomeScreen } from './components/WelcomeScreen';
import { site } from './data/sakilaContent';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';

export function App() {
  const reducedMotion = usePrefersReducedMotion();

  const handleOpen = () => {
    document.getElementById('hero')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#welcome">
        Skip to the keepsake
      </a>

      <ScrollProgress />
      <SiteNav />

      <main>
        <WelcomeScreen onOpen={handleOpen} />
        <BirthdayHero />
        <PhotoSpiral />
        <PolaroidGallery />
        <FriendshipTimeline />
        <ScrapbookBook />
        <HeartfeltLetter />
        <OpenWhenLetters />
        <FriendshipNotes />
        <FinalSurprise />
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div className="site-footer__top">
            <div className="site-footer__brand">
              <span className="site-footer__monogram" aria-hidden="true">
                S
              </span>
              <div>
                <p className="site-footer__title">For {site.recipient}, with all my friendship.</p>
                <p className="site-footer__subtitle">
                  A little corner of the internet that says: I’m glad you were born.
                </p>
              </div>
            </div>

            <div className="site-footer__links">
              <a href="#welcome">Back to the beginning</a>
              <a href="#letter">Read the letter again</a>
              <a href="#open-when">Open a letter</a>
            </div>
          </div>

          <div className="site-footer__divider" aria-hidden="true" />

          <div className="site-footer__bottom">
            <span>
              <Sparkles size={12} /> {site.birthdayDate} · a digital keepsake
            </span>
            <span className="site-footer__hand">{site.signature}</span>
            <span>
              <Heart size={12} fill="currentColor" /> eight photographs, countless memories
            </span>
            <a href="#welcome" className="site-footer__top-link">
              <ArrowUp size={13} /> Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
