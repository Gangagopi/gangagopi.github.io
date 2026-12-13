import { PROFILE } from '../../content/profile';
import { CapabilityArtwork } from '../../components/CapabilityArtwork/CapabilityArtwork';
import { Reveal } from '../../components/Reveal/Reveal';
import styles from './AboutSection.module.css';

export function AboutSection() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <span className="section-eyebrow">About me</span>
            <h2 id="about-heading" className="section-title">
              Engineering reliable web and mobile systems end to end.
            </h2>
          </header>
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.narrativeCol}>
            <div className={styles.paragraphs}>
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className={styles.factsGrid}>
              {PROFILE.keyFacts.map((fact) => (
                <div key={fact.label} className={styles.factCard}>
                  <dt className={styles.factLabel}>{fact.label}</dt>
                  <dd className={styles.factValue}>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className={styles.capabilitiesCol} delayMs={100}>
            <div className={styles.capabilitiesGrid}>
              {PROFILE.capabilities.map((capability) => (
                <article key={capability.id} className={styles.capabilityCard}>
                  <CapabilityArtwork artwork={capability.artwork} />
                  <h3 className={styles.capabilityTitle}>{capability.title}</h3>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
