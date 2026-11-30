import { useEffect, useRef, useState } from 'react';
import { MousePointerClick, Pause, Play, Sparkles } from 'lucide-react';
import { photos, spiral } from '../data/sakilaContent';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { PhotoLightbox } from './common/PhotoLightbox';
import { Reveal } from './common/Reveal';
import { SakilaImage } from './common/SakilaImage';
import { SectionHeading } from './common/SectionHeading';

export function PhotoSpiral() {
  const reducedMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pausedRef = useRef(false);
  const offsetRef = useRef(0);

  useEffect(() => {
    pausedRef.current = paused || hovered;
  }, [paused, hovered]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const count = photos.length;
    let frame = 0;
    let lastTime = performance.now();
    let width = stage.clientWidth;
    let height = stage.clientHeight;
    let inView = true;
    let hasSetReady = false;
    let disposed = false;

    const updateSize = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
    };

    const render = () => {
      const radiusX = Math.min(width * 0.37, 430);
      const radiusY = Math.min(height * 0.33, 238);

      photos.forEach((_, index) => {
        const element = itemRefs.current[index];
        if (!element) return;

        const angle = (360 / count) * index + offsetRef.current;
        const radians = (angle * Math.PI) / 180;
        const depth = (Math.sin(radians) + 1) / 2;
        const x = Math.cos(radians) * radiusX;
        const y = Math.sin(radians) * radiusY;
        const scale = 0.58 + depth * 0.42;
        const tilt = Math.cos(radians) * 8;

        element.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${tilt}deg)`;
        element.style.opacity = `${0.34 + depth * 0.66}`;
        element.style.zIndex = `${Math.round(depth * 100)}`;
        element.style.filter = `blur(${(1 - depth) * 0.9}px) brightness(${0.82 + depth * 0.2})`;
      });

      if (!hasSetReady) {
        hasSetReady = true;
        setReady(true);
      }
    };

    const tick = (time: number) => {
      if (disposed) return;
      const delta = Math.min(64, time - lastTime);
      lastTime = time;

      if (!pausedRef.current && !reducedMotion && inView) {
        offsetRef.current = (offsetRef.current + delta * 0.0042) % 360;
      }

      render();
      frame = requestAnimationFrame(tick);
    };

    updateSize();
    render();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        updateSize();
        if (reducedMotion) render();
      });
      resizeObserver.observe(stage);
    } else {
      window.addEventListener('resize', updateSize);
    }

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined' && !reducedMotion) {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (inView && !frame) {
            lastTime = performance.now();
            frame = requestAnimationFrame(tick);
          } else if (!inView && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
          }
        },
        { threshold: 0.04 }
      );
      intersectionObserver.observe(stage);
    } else if (!reducedMotion) {
      frame = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, [reducedMotion]);

  return (
    <section id="spiral" className="spiral-section">
      <div className="spiral-section__wash" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <SectionHeading
            label={spiral.label}
            title={spiral.title}
            subtitle={spiral.subtitle}
            icon={<Sparkles size={13} />}
          />
        </Reveal>

        <Reveal variant="scale" delay={100}>
          <div
            ref={stageRef}
            className={`orbit-stage ${ready ? 'is-ready' : ''}`}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setHovered(true);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') setHovered(false);
            }}
          >
            <div className="orbit-stage__ring" aria-hidden="true" />
            <div className="orbit-stage__ring orbit-stage__ring--inner" aria-hidden="true" />
            <div className="orbit-stage__glow" aria-hidden="true" />

            <div className="orbit-center">
              <span className="orbit-center__top">{spiral.centerTop}</span>
              <span className="orbit-center__name">{spiral.centerName}</span>
              <span className="orbit-center__monogram" aria-hidden="true">
                S
              </span>
              <span className="orbit-center__hint">
                <MousePointerClick size={12} />
                {spiral.hint}
              </span>
            </div>

            {photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                className="orbit-photo"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View photograph ${photo.number}: ${photo.title}`}
              >
                <span className="orbit-photo__frame">
                  <span className="orbit-photo__tape" aria-hidden="true" />
                  <span className="orbit-photo__image">
                    <SakilaImage
                      photo={photo}
                      sizes="(max-width: 720px) 30vw, 160px"
                      alt={photo.alt}
                    />
                  </span>
                  <span className="orbit-photo__caption">{photo.title}</span>
                </span>
              </button>
            ))}

            <button
              type="button"
              className="orbit-control"
              onClick={() => setPaused((current) => !current)}
              aria-label={paused ? 'Resume the photo orbit' : 'Pause the photo orbit'}
            >
              {paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} />}
              <span>{paused ? 'Play' : 'Pause'}</span>
            </button>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="spiral-footnote">
            <span className="spiral-footnote__line" aria-hidden="true" />
            {spiral.footnote}
            <span className="spiral-footnote__line" aria-hidden="true" />
          </p>
        </Reveal>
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
