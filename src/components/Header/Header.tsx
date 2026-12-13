import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { LuMenu, LuMoon, LuSun, LuX } from 'react-icons/lu';
import { PROFILE } from '../../content/profile';
import { useScrollStop } from '../../hooks/useScrollStop';
import type { ThemeMode } from '../../hooks/useTheme';
import { cx } from '../../utils/classNames';
import styles from './Header.module.css';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About me' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
];

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const isScrolling = useScrollStop(320, 40);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);

  const isHidden = isScrolling && !isDrawerOpen && !isFocusedWithin;

  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen]);

  const handleNavClick = () => {
    setIsDrawerOpen(false);
  };

  return (
    <header
      className={cx(styles.header, isHidden && styles.hidden)}
      onFocusCapture={() => {
        setIsFocusedWithin(true);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocusedWithin(false);
        }
      }}
    >
      <div className={styles.glassbar}>
        <a href="#top" className={styles.brand} title="Back to top">
          <span className={styles.brandMark} aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span className={styles.brandName}>{PROFILE.name}</span>
        </a>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href="#contact" className={styles.contactCta}>
            Contact
          </a>

          <button
            type="button"
            className={styles.iconBtn}
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? (
              <LuMoon className={styles.icon} aria-hidden="true" />
            ) : (
              <LuSun className={styles.icon} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className={cx(styles.iconBtn, styles.menuToggle)}
            onClick={() => {
              setIsDrawerOpen((prev) => !prev);
            }}
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isDrawerOpen ? (
              <LuX className={styles.icon} aria-hidden="true" />
            ) : (
              <LuMenu className={styles.icon} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isDrawerOpen && (
          <m.nav
            id="mobile-nav-drawer"
            className={styles.mobileDrawer}
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={styles.mobileLink}
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" className={styles.mobileCta} onClick={handleNavClick}>
              Contact
            </a>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
