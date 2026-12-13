import type { ProjectArtworkKey } from '../../content/types';
import styles from './ProjectArtwork.module.css';

interface ProjectArtworkProps {
  artwork: ProjectArtworkKey;
}

export function ProjectArtwork({ artwork }: ProjectArtworkProps) {
  return (
    <div className={styles.stage} aria-hidden="true">
      {artwork === 'pocket-mart' && (
        <svg viewBox="0 0 420 260" fill="none" className={styles.svg}>
          {/* Mobile storefront schematic */}
          <rect
            x="28"
            y="26"
            width="112"
            height="208"
            rx="20"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-accent)"
            strokeWidth="1.75"
          />
          <rect
            x="40"
            y="46"
            width="88"
            height="36"
            rx="8"
            fill="var(--color-accent)"
            fillOpacity="0.18"
          />
          <rect x="48" y="56" width="52" height="7" rx="3.5" fill="var(--color-accent)" />
          <rect
            x="48"
            y="68"
            width="34"
            height="5"
            rx="2.5"
            fill="var(--color-accent-tertiary)"
            fillOpacity="0.7"
          />
          <rect
            x="40"
            y="92"
            width="40"
            height="44"
            rx="8"
            fill="var(--color-accent-wash)"
            fillOpacity="0.65"
          />
          <rect
            x="88"
            y="92"
            width="40"
            height="44"
            rx="8"
            fill="var(--color-accent-wash)"
            fillOpacity="0.65"
          />
          <rect
            x="40"
            y="144"
            width="40"
            height="44"
            rx="8"
            fill="var(--color-accent-wash)"
            fillOpacity="0.65"
          />
          <rect
            x="88"
            y="144"
            width="40"
            height="44"
            rx="8"
            fill="var(--color-accent-wash)"
            fillOpacity="0.65"
          />
          <rect x="40" y="198" width="88" height="22" rx="11" fill="var(--color-accent)" />

          {/* API + S3 flow */}
          <path
            d="M140 100H202M140 164H202"
            stroke="var(--color-accent)"
            strokeWidth="1.75"
            strokeDasharray="5 5"
          />
          <circle cx="171" cy="100" r="5" fill="var(--color-accent)" />
          <circle cx="171" cy="164" r="5" fill="var(--color-accent-secondary)" />

          {/* Admin + Storage nodes */}
          <rect
            x="202"
            y="42"
            width="190"
            height="94"
            rx="14"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-accent-secondary)"
            strokeWidth="1.5"
          />
          <rect
            x="218"
            y="58"
            width="68"
            height="10"
            rx="5"
            fill="var(--color-accent)"
            fillOpacity="0.85"
          />
          <rect
            x="218"
            y="78"
            width="158"
            height="16"
            rx="6"
            fill="var(--color-accent-wash)"
            fillOpacity="0.55"
          />
          <rect
            x="218"
            y="102"
            width="118"
            height="16"
            rx="6"
            fill="var(--color-accent-wash)"
            fillOpacity="0.4"
          />

          <rect
            x="202"
            y="152"
            width="90"
            height="72"
            rx="12"
            fill="var(--color-accent)"
            fillOpacity="0.14"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <rect x="216" y="170" width="62" height="8" rx="4" fill="var(--color-accent)" />
          <rect
            x="216"
            y="186"
            width="44"
            height="8"
            rx="4"
            fill="var(--color-accent-tertiary)"
            fillOpacity="0.7"
          />
          <rect
            x="216"
            y="202"
            width="54"
            height="8"
            rx="4"
            fill="var(--color-accent-secondary)"
            fillOpacity="0.5"
          />

          <rect
            x="304"
            y="152"
            width="88"
            height="72"
            rx="12"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-accent-tertiary)"
            strokeWidth="1.5"
          />
          <circle
            cx="348"
            cy="182"
            r="14"
            fill="var(--color-accent)"
            fillOpacity="0.2"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <path
            d="M342 182L346 186L354 178"
            stroke="var(--color-accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="322"
            y="204"
            width="52"
            height="6"
            rx="3"
            fill="var(--color-accent-secondary)"
            fillOpacity="0.6"
          />
        </svg>
      )}

      {artwork === 'livestock' && (
        <svg viewBox="0 0 420 260" fill="none" className={styles.svg}>
          {/* Web + Mobile unified frame */}
          <rect
            x="34"
            y="34"
            width="236"
            height="166"
            rx="14"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-accent)"
            strokeWidth="1.6"
          />
          <line
            x1="34"
            y1="62"
            x2="270"
            y2="62"
            stroke="var(--color-accent)"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          <circle cx="50" cy="48" r="4" fill="var(--color-accent)" />
          <circle cx="64" cy="48" r="4" fill="var(--color-accent-tertiary)" />
          <rect
            x="50"
            y="78"
            width="96"
            height="44"
            rx="8"
            fill="var(--color-accent)"
            fillOpacity="0.16"
          />
          <circle cx="72" cy="100" r="10" fill="var(--color-accent)" />
          <rect x="90" y="92" width="44" height="6" rx="3" fill="var(--color-accent)" />
          <rect
            x="90"
            y="104"
            width="32"
            height="5"
            rx="2.5"
            fill="var(--color-accent-secondary)"
            fillOpacity="0.65"
          />

          <rect
            x="158"
            y="78"
            width="96"
            height="44"
            rx="8"
            fill="var(--color-accent-wash)"
            fillOpacity="0.55"
          />
          <rect x="170" y="92" width="70" height="6" rx="3" fill="var(--color-accent-secondary)" />
          <rect
            x="170"
            y="104"
            width="48"
            height="5"
            rx="2.5"
            fill="var(--color-accent-tertiary)"
            fillOpacity="0.7"
          />

          {/* Multi-language & media bars */}
          <rect
            x="50"
            y="136"
            width="60"
            height="22"
            rx="11"
            fill="var(--color-accent)"
            fillOpacity="0.85"
          />
          <rect
            x="118"
            y="136"
            width="60"
            height="22"
            rx="11"
            fill="var(--color-accent-wash)"
            fillOpacity="0.75"
          />
          <rect
            x="186"
            y="136"
            width="68"
            height="22"
            rx="11"
            fill="var(--color-accent-wash)"
            fillOpacity="0.75"
          />
          <rect
            x="50"
            y="168"
            width="204"
            height="14"
            rx="7"
            fill="var(--color-accent)"
            fillOpacity="0.14"
          />

          {/* Overlapping React Native mobile device */}
          <rect
            x="288"
            y="54"
            width="98"
            height="174"
            rx="18"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-accent)"
            strokeWidth="1.75"
          />
          <circle
            cx="337"
            cy="96"
            r="18"
            fill="var(--color-accent)"
            fillOpacity="0.2"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <path
            d="M337 86C332.6 86 329 89.6 329 94C329 99.6 337 108 337 108C337 108 345 99.6 345 94C345 89.6 341.4 86 337 86Z"
            fill="var(--color-accent)"
          />
          <rect
            x="304"
            y="128"
            width="66"
            height="10"
            rx="5"
            fill="var(--color-accent)"
            fillOpacity="0.75"
          />
          <rect
            x="304"
            y="146"
            width="66"
            height="28"
            rx="6"
            fill="var(--color-accent-wash)"
            fillOpacity="0.6"
          />
          <rect
            x="304"
            y="182"
            width="66"
            height="28"
            rx="6"
            fill="var(--color-accent)"
            fillOpacity="0.18"
          />
        </svg>
      )}

      {artwork === 'near2me' && (
        <svg viewBox="0 0 420 260" fill="none" className={styles.svg}>
          {/* Geo-search radar rings */}
          <circle
            cx="152"
            cy="130"
            r="96"
            stroke="var(--color-accent-tertiary)"
            strokeOpacity="0.32"
            strokeWidth="1.5"
            strokeDasharray="5 6"
          />
          <circle
            cx="152"
            cy="130"
            r="64"
            stroke="var(--color-accent)"
            strokeOpacity="0.38"
            strokeWidth="1.5"
          />
          <circle
            cx="152"
            cy="130"
            r="32"
            fill="var(--color-accent)"
            fillOpacity="0.16"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <circle cx="152" cy="130" r="9" fill="var(--color-accent)" />

          {/* Nearby merchant pins */}
          <circle
            cx="96"
            cy="90"
            r="12"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-accent-secondary)"
            strokeWidth="1.75"
          />
          <circle cx="96" cy="90" r="4" fill="var(--color-accent-secondary)" />
          <circle
            cx="204"
            cy="82"
            r="12"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-accent)"
            strokeWidth="1.75"
          />
          <circle cx="204" cy="82" r="4" fill="var(--color-accent)" />
          <circle
            cx="112"
            cy="182"
            r="12"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-accent)"
            strokeWidth="1.75"
          />
          <circle cx="112" cy="182" r="4" fill="var(--color-accent)" />

          {/* Real-time notification & cron cards */}
          <rect
            x="256"
            y="42"
            width="136"
            height="54"
            rx="12"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <circle cx="280" cy="69" r="10" fill="var(--color-accent)" fillOpacity="0.22" />
          <circle cx="280" cy="69" r="4" fill="var(--color-accent)" />
          <rect x="298" y="60" width="76" height="7" rx="3.5" fill="var(--color-accent)" />
          <rect
            x="298"
            y="73"
            width="52"
            height="5"
            rx="2.5"
            fill="var(--color-accent-secondary)"
            fillOpacity="0.6"
          />

          <rect
            x="256"
            y="108"
            width="136"
            height="54"
            rx="12"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-accent-secondary)"
            strokeWidth="1.5"
          />
          <rect
            x="272"
            y="124"
            width="66"
            height="7"
            rx="3.5"
            fill="var(--color-accent-secondary)"
          />
          <rect
            x="272"
            y="138"
            width="104"
            height="10"
            rx="5"
            fill="var(--color-accent-wash)"
            fillOpacity="0.65"
          />

          <rect
            x="256"
            y="174"
            width="136"
            height="48"
            rx="12"
            fill="var(--color-accent)"
            fillOpacity="0.14"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <circle cx="280" cy="198" r="9" stroke="var(--color-accent)" strokeWidth="1.75" />
          <path
            d="M280 193V198L284 200"
            stroke="var(--color-accent)"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <rect
            x="298"
            y="194"
            width="74"
            height="8"
            rx="4"
            fill="var(--color-accent)"
            fillOpacity="0.8"
          />
        </svg>
      )}

      {artwork === 'nearby-estate' && (
        <svg viewBox="0 0 420 260" fill="none" className={styles.svg}>
          {/* Map grid backdrop */}
          <rect
            x="28"
            y="34"
            width="234"
            height="192"
            rx="16"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-accent)"
            strokeWidth="1.6"
          />
          <path
            d="M28 96H262M28 162H262M98 34V226M184 34V226"
            stroke="var(--color-accent)"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />

          {/* Property filter chips */}
          <rect x="44" y="48" width="52" height="22" rx="11" fill="var(--color-accent)" />
          <rect
            x="104"
            y="48"
            width="52"
            height="22"
            rx="11"
            fill="var(--color-accent-wash)"
            fillOpacity="0.8"
          />
          <rect
            x="164"
            y="48"
            width="52"
            height="22"
            rx="11"
            fill="var(--color-accent-wash)"
            fillOpacity="0.8"
          />

          {/* Property pins */}
          <path
            d="M104 114L126 98L148 114V138H104V114Z"
            fill="var(--color-accent)"
            fillOpacity="0.22"
            stroke="var(--color-accent)"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M174 150L196 134L218 150V174H174V150Z"
            fill="var(--color-accent-secondary)"
            fillOpacity="0.24"
            stroke="var(--color-accent-secondary)"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="80" cy="184" r="10" fill="var(--color-accent)" />
          <circle cx="220" cy="108" r="8" fill="var(--color-accent-tertiary)" />

          {/* Mobile property detail card */}
          <rect
            x="278"
            y="42"
            width="114"
            height="176"
            rx="18"
            fill="var(--color-surface-elevated)"
            stroke="var(--color-accent)"
            strokeWidth="1.75"
          />
          <rect
            x="292"
            y="58"
            width="86"
            height="58"
            rx="10"
            fill="var(--color-accent)"
            fillOpacity="0.18"
          />
          <path
            d="M320 96L335 80L350 96V106H320V96Z"
            fill="var(--color-accent)"
            fillOpacity="0.85"
          />
          <rect x="292" y="128" width="70" height="8" rx="4" fill="var(--color-accent)" />
          <rect
            x="292"
            y="142"
            width="86"
            height="6"
            rx="3"
            fill="var(--color-accent-secondary)"
            fillOpacity="0.55"
          />
          <rect
            x="292"
            y="156"
            width="58"
            height="6"
            rx="3"
            fill="var(--color-accent-tertiary)"
            fillOpacity="0.55"
          />
          <rect x="292" y="178" width="86" height="24" rx="12" fill="var(--color-accent)" />
        </svg>
      )}
    </div>
  );
}
