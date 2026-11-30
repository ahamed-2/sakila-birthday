import { useEffect, useRef, useState } from 'react';

/**
 * Reveals an element once it enters the viewport. The animation itself is
 * defined in CSS so reduced-motion users get the final state immediately.
 */
export function useScrollReveal<T extends HTMLElement>(threshold = 0.16) {
  const ref = useRef<T | null>(null);
  // If IntersectionObserver is unavailable, show content immediately.
  const [isVisible, setIsVisible] = useState(
    () => typeof window !== 'undefined' && typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}
