import { useEffect, useRef, useState } from 'react';

export function useScrollStop(delayMs = 320, minScrollY = 0): boolean {
  const [isScrolling, setIsScrolling] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY <= minScrollY) {
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        setIsScrolling(false);
        return;
      }

      setIsScrolling(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
        timerRef.current = null;
      }, delayMs);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [delayMs, minScrollY]);

  return isScrolling;
}
