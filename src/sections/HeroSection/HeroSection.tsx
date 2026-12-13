import { LuArrowRight, LuDownload } from 'react-icons/lu';
import { PROFILE } from '../../content/profile';
import { HERO_MARQUEE_TECHS } from '../../content/skills';
import { getResumeLink } from '../../utils/resumeUrl';
import { ContactIcon } from '../../components/ContactIcon/ContactIcon';
import { PortraitTemplate } from '../../components/PortraitTemplate/PortraitTemplate';
import { TechIcon } from '../../components/TechIcon/TechIcon';
import { cx } from '../../utils/classNames';
import styles from './HeroSection.module.css';

const HERO_SOCIAL_IDS = new Set(['email', 'linkedin', 'github']);

export function HeroSection() {
  const resume = getResumeLink();
  const quickLinks = PROFILE.contacts.filter((contact) => HERO_SOCIAL_IDS.has(contact.id));

  return (
    <section id="top" className={styles.hero} aria-label="Introduction">
      {/* Ambient radial wash & orbital SVG backdrop */}
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.radialWash} />
        <svg viewBox="0 0 1440 820" fill="none" className={styles.orbitals}>
          <path
            d="M-120 620C210 340 590 210 1040 280C1250 312 1410 245 1560 120"
            stroke="var(--color-orbital-stroke)"
            strokeWidth="1.5"
          />
          <path
            d="M-80 720C320 460 720 380 1120 460C1320 500 1460 440 1580 320"
            stroke="var(--color-orbital-stroke)"
            strokeWidth="1.25"
            strokeDasharray="6 10"
          />
          <circle
            cx="1110"
            cy="350"
            r="260"
            stroke="var(--color-orbital-stroke)"
            strokeWidth="1.25"
          />
        </svg>
      </div>

      <div className={cx('container', styles.inner)}>
        <div className={styles.grid}>
          <div className={styles.copyColumn}>
            <h1 className={styles.heading}>
              <span className={styles.greeting}>Hi,</span>
              <span className={styles.name}>I&rsquo;m {PROFILE.name}</span>
              <span className={styles.role}>{PROFILE.roleLine}</span>
            </h1>

            <p className={styles.summary}>{PROFILE.heroSummary}</p>

            <div className={styles.ctaRow}>
              <a href="#work" className={styles.primaryCta}>
                <span>View work</span>
                <LuArrowRight className={styles.ctaIcon} aria-hidden="true" />
              </a>

              <a
                href={resume.href}
                className={styles.secondaryCta}
                download={resume.isExternal ? undefined : 'Ganga_Gopi_Resume.pdf'}
                target={resume.isExternal ? '_blank' : undefined}
                rel={resume.isExternal ? 'noopener noreferrer' : undefined}
              >
                <LuDownload className={styles.ctaIcon} aria-hidden="true" />
                <span>Download resume</span>
              </a>
            </div>

            <div className={styles.quickLinks} aria-label="Direct profiles">
              {quickLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.isExternal ? '_blank' : undefined}
                  rel={link.isExternal ? 'noopener noreferrer' : undefined}
                  className={styles.quickLinkBtn}
                  aria-label={`${link.label}: ${link.value}`}
                  title={`${link.label}: ${link.value}`}
                >
                  <ContactIcon id={link.id} className={styles.quickLinkIcon} />
                </a>
              ))}
            </div>
          </div>

          <div className={styles.visualColumn}>
            <div className={styles.orbStage}>
              <div className={styles.orbGlow} aria-hidden="true" />
              <span className={cx(styles.floatSquare, styles.sqTopLeft)} aria-hidden="true" />
              <span className={cx(styles.floatSquare, styles.sqBottomRight)} aria-hidden="true" />
              <span className={cx(styles.floatDot, styles.dotTopRight)} aria-hidden="true" />
              <span className={cx(styles.floatDot, styles.dotBottomLeft)} aria-hidden="true" />

              <div className={styles.portraitCircle}>
                {PROFILE.portraitSrc ? (
                  <img
                    src={PROFILE.portraitSrc}
                    alt={PROFILE.portraitAlt}
                    className={styles.portraitImg}
                    width={360}
                    height={360}
                    fetchPriority="high"
                    decoding="async"
                  />
                ) : (
                  <PortraitTemplate />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Docked Key-Tech Marquee */}
      <div className={styles.marqueeDock} aria-label="Core technologies">
        <div className={styles.marqueeTrack}>
          <ul className={styles.marqueeGroup}>
            {HERO_MARQUEE_TECHS.map((tech) => (
              <li key={tech.name} className={styles.marqueeItem}>
                <TechIcon iconKey={tech.iconKey} monochrome={true} size="sm" />
                <span>{tech.name}</span>
              </li>
            ))}
          </ul>
          <ul className={cx(styles.marqueeGroup, styles.marqueeClone)} aria-hidden="true">
            {HERO_MARQUEE_TECHS.map((tech) => (
              <li key={`${tech.name}-clone`} className={styles.marqueeItem}>
                <TechIcon iconKey={tech.iconKey} monochrome={true} size="sm" />
                <span>{tech.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
