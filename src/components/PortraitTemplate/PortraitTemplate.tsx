import { PROFILE } from '../../content/profile';
import styles from './PortraitTemplate.module.css';

export function PortraitTemplate() {
  return (
    <div className={styles.frame} role="img" aria-label={PROFILE.portraitAlt}>
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.svg}
      >
        <defs>
          <linearGradient
            id="portraitOrbGrad"
            x1="36"
            y1="24"
            x2="284"
            y2="296"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="var(--palette-lavender)" stopOpacity="0.45" />
            <stop offset="55%" stopColor="var(--palette-cornflower)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--palette-royal)" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient
            id="portraitStrokeGrad"
            x1="60"
            y1="50"
            x2="260"
            y2="270"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--color-accent-secondary)" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <circle cx="160" cy="160" r="142" fill="url(#portraitOrbGrad)" />
        <circle
          cx="160"
          cy="160"
          r="122"
          stroke="url(#portraitStrokeGrad)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <circle
          cx="160"
          cy="160"
          r="94"
          stroke="var(--color-accent-tertiary)"
          strokeOpacity="0.38"
          strokeWidth="1.5"
        />

        {/* Geometric architect nodes */}
        <rect
          x="108"
          y="78"
          width="16"
          height="16"
          rx="4"
          fill="var(--color-accent)"
          fillOpacity="0.22"
        />
        <rect
          x="202"
          y="224"
          width="14"
          height="14"
          rx="4"
          fill="var(--color-accent-secondary)"
          fillOpacity="0.3"
        />
        <circle cx="228" cy="96" r="5" fill="var(--color-accent)" fillOpacity="0.65" />
        <circle cx="92" cy="212" r="4" fill="var(--color-accent-tertiary)" fillOpacity="0.7" />

        {/* Central emblem */}
        <rect
          x="96"
          y="108"
          width="128"
          height="104"
          rx="26"
          fill="var(--color-surface-elevated)"
          fillOpacity="0.88"
        />
        <path
          d="M120 132H200"
          stroke="var(--color-accent)"
          strokeOpacity="0.24"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="160"
          y="174"
          textAnchor="middle"
          fill="var(--color-accent)"
          fontFamily="var(--font-heading)"
          fontWeight="700"
          fontSize="44"
          letterSpacing="-0.04em"
        >
          {PROFILE.initials}
        </text>
        <path
          d="M132 192H188"
          stroke="var(--color-accent-secondary)"
          strokeOpacity="0.4"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
