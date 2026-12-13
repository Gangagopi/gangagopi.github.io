import { Reveal } from '../Reveal/Reveal';
import { cx } from '../../utils/classNames';
import styles from './Timeline.module.css';

export interface TimelineEntry {
  id: string;
  title: string;
  organization: string;
  meta: string;
  isHighlighted: boolean;
  bullets?: string[];
  note?: string;
}

interface TimelineProps {
  entries: TimelineEntry[];
}

export function Timeline({ entries }: TimelineProps) {
  return (
    <ol className={styles.timeline}>
      {entries.map((entry, index) => (
        <li key={entry.id} className={styles.item}>
          <span
            className={cx(styles.marker, entry.isHighlighted && styles.markerActive)}
            aria-hidden="true"
          />
          <Reveal delayMs={index * 60}>
            <article className={styles.card}>
              <header className={styles.header}>
                <div className={styles.headingGroup}>
                  <h3 className={styles.title}>{entry.title}</h3>
                  <p className={styles.organization}>{entry.organization}</p>
                </div>
                <p className={styles.meta}>{entry.meta}</p>
              </header>

              {entry.note && <p className={styles.note}>{entry.note}</p>}

              {entry.bullets && entry.bullets.length > 0 && (
                <ul className={styles.bullets}>
                  {entry.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className={styles.bulletItem}>
                      <span className={styles.bulletDot} aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
