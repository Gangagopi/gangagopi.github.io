import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'portfolio-theme';

function readDomTheme(): ThemeMode {
  if (typeof document === 'undefined') {
    return 'light';
  }
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'dark' ? 'dark' : 'light';
}

export function useTheme() {
  // Match SSR default ('light') during hydration, then sync from pre-paint DOM attribute.
  const [theme, setTheme] = useState<ThemeMode>('light');

  useEffect(() => {
    setTheme(readDomTheme());
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (event: MediaQueryListEvent) => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored !== 'light' && stored !== 'dark') {
          const next: ThemeMode = event.matches ? 'dark' : 'light';
          document.documentElement.setAttribute('data-theme', next);
          setTheme(next);
        }
      } catch {
        const next: ThemeMode = event.matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        setTheme(next);
      }
    };

    media.addEventListener('change', handleMediaChange);
    return () => {
      media.removeEventListener('change', handleMediaChange);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors in restricted browsing contexts.
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
