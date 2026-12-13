import { useEffect, useRef, useState } from 'react';

type RevealState = 'pending' | 'visible' | undefined;

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [revealState, setRevealState] = useState<RevealState>(undefined);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setRevealState('visible');
      return;
    }

    const rect = element.getBoundingClientRect();
    const isAlreadyInView = rect.top < window.innerHeight * 0.96;
    if (isAlreadyInView) {
      setRevealState('visible');
      return;
    }

    setRevealState('pending');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealState('visible');
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px',
      },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, []);

  return { ref, revealState };
}
