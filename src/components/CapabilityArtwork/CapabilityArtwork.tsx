import type { CapabilityArtworkKey } from '../../content/types';
import styles from './CapabilityArtwork.module.css';

interface CapabilityArtworkProps {
  artwork: CapabilityArtworkKey;
}

export function CapabilityArtwork({ artwork }: CapabilityArtworkProps) {
  return (
    <div className={styles.canvas} aria-hidden="true">
      {artwork === 'mobile' && (
        <svg viewBox="0 0 120 96" fill="none" className={styles.svg}>
          <rect
            x="24"
            y="12"
            width="42"
            height="72"
            rx="10"
            fill="var(--color-accent-wash)"
            fillOpacity="0.55"
          />
          <rect x="30" y="20" width="30" height="48" rx="4" fill="var(--color-surface-elevated)" />
          <rect
            x="35"
            y="26"
            width="20"
            height="8"
            rx="3"
            fill="var(--color-accent)"
            fillOpacity="0.75"
          />
          <rect
            x="35"
            y="39"
            width="20"
            height="12"
            rx="3"
            fill="var(--color-accent-tertiary)"
            fillOpacity="0.35"
          />
          <rect
            x="54"
            y="24"
            width="42"
            height="60"
            rx="9"
            fill="var(--color-accent)"
            fillOpacity="0.18"
            stroke="var(--color-accent)"
            strokeWidth="1.75"
          />
          <circle cx="75" cy="48" r="10" fill="var(--color-accent)" fillOpacity="0.85" />
          <path
            d="M71 48L74 51L80 45"
            stroke="var(--color-cta-text)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {artwork === 'fullstack' && (
        <svg viewBox="0 0 120 96" fill="none" className={styles.svg}>
          <rect
            x="14"
            y="16"
            width="92"
            height="64"
            rx="10"
            fill="var(--color-accent-wash)"
            fillOpacity="0.5"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <line
            x1="14"
            y1="30"
            x2="106"
            y2="30"
            stroke="var(--color-accent)"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="23" r="2.5" fill="var(--color-accent)" />
          <circle cx="32" cy="23" r="2.5" fill="var(--color-accent-secondary)" />
          <rect
            x="22"
            y="38"
            width="24"
            height="32"
            rx="5"
            fill="var(--color-accent)"
            fillOpacity="0.22"
          />
          <rect
            x="52"
            y="38"
            width="44"
            height="14"
            rx="4"
            fill="var(--color-accent)"
            fillOpacity="0.8"
          />
          <rect
            x="52"
            y="57"
            width="20"
            height="13"
            rx="4"
            fill="var(--color-accent-tertiary)"
            fillOpacity="0.45"
          />
          <rect
            x="76"
            y="57"
            width="20"
            height="13"
            rx="4"
            fill="var(--color-accent-secondary)"
            fillOpacity="0.45"
          />
        </svg>
      )}
      {artwork === 'apis' && (
        <svg viewBox="0 0 120 96" fill="none" className={styles.svg}>
          <rect
            x="16"
            y="20"
            width="32"
            height="22"
            rx="6"
            fill="var(--color-accent)"
            fillOpacity="0.2"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <rect
            x="16"
            y="54"
            width="32"
            height="22"
            rx="6"
            fill="var(--color-accent-secondary)"
            fillOpacity="0.2"
            stroke="var(--color-accent-secondary)"
            strokeWidth="1.5"
          />
          <path
            d="M48 31H70M48 65H70M60 31V65M60 48H74"
            stroke="var(--color-accent)"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M84 36C77.5 36 72 41 72 47.5C72 53.8 77.2 59 83.5 59H98C103 59 107 55 107 50C107 45.4 103.5 41.6 99 41C97.4 35.8 92.6 32 87 32C85.9 32 84.9 32.1 84 32.4"
            fill="var(--color-accent)"
            fillOpacity="0.22"
            stroke="var(--color-accent)"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="60" cy="48" r="4" fill="var(--color-accent)" />
        </svg>
      )}
      {artwork === 'geolocation' && (
        <svg viewBox="0 0 120 96" fill="none" className={styles.svg}>
          <circle
            cx="60"
            cy="48"
            r="34"
            stroke="var(--color-accent-tertiary)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />
          <circle
            cx="60"
            cy="48"
            r="22"
            stroke="var(--color-accent)"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <path
            d="M60 22C50.6 22 43 29.6 43 39C43 51.4 60 72 60 72C60 72 77 51.4 77 39C77 29.6 69.4 22 60 22Z"
            fill="var(--color-accent)"
            fillOpacity="0.24"
            stroke="var(--color-accent)"
            strokeWidth="1.75"
          />
          <circle cx="60" cy="39" r="6" fill="var(--color-accent)" />
          <circle cx="88" cy="28" r="4.5" fill="var(--color-accent-secondary)" />
          <circle cx="30" cy="64" r="3.5" fill="var(--color-accent-tertiary)" />
        </svg>
      )}
    </div>
  );
}
