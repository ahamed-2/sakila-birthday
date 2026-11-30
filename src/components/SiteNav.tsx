import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { site } from '../data/sakilaContent';

const links = [
  { id: 'hero', label: 'Her Day' },
  { id: 'spiral', label: 'Photos' },
  { id: 'timeline', label: 'Our Story' },
  { id: 'scrapbook', label: 'Scrapbook' },
  { id: 'letter', label: 'Letter' },
  { id: 'open-when', label: 'Open When' },
  { id: 'notes', label: 'Notes' },
];

const sectionIds = [...links.map((link) => link.id), 'final'];

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (frameRef.current) return;
      frameRef.current = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 28);
        frameRef.current = 0;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: [0, 0.15, 0.4] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-nav ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''}`}>
        <div className="site-nav__inner">
          <a className="site-nav__logo" href="#welcome" onClick={closeMenu} aria-label="Back to the beginning">
            <span className="site-nav__monogram" aria-hidden="true">
              S
            </span>
            <span className="site-nav__logo-copy">
              <em>for</em>
              <strong>{site.recipient}</strong>
            </span>
          </a>

          <nav className="site-nav__links" aria-label="Main navigation">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={active === link.id ? 'is-active' : ''}
                aria-current={active === link.id ? 'location' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="site-nav__aside">
            <span className="site-nav__date">{site.birthdayNumeric}</span>
            <a className="site-nav__final-link" href="#final">
              One last thing
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="site-nav__menu-button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        className={`site-menu ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="site-menu__inner">
          <span className="site-menu__eyebrow">a little map of us</span>
          <nav className="site-menu__links" aria-label="Mobile navigation">
            {links.map((link, index) => (
              <a key={link.id} href={`#${link.id}`} onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
                <span className="site-menu__number">{String(index + 1).padStart(2, '0')}</span>
                <span>{link.label}</span>
              </a>
            ))}
            <a href="#final" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              <span className="site-menu__number">08</span>
              <span>One Last Thing</span>
            </a>
          </nav>
          <div className="site-menu__foot">
            <span>{site.birthdayShort}</span>
            <span>{site.signature}</span>
          </div>
        </div>
      </div>
    </>
  );
}
