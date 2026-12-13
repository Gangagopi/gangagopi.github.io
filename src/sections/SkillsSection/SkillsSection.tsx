import { ENGINEERING_PRACTICES, SKILL_CATEGORIES } from '../../content/skills';
import { Reveal } from '../../components/Reveal/Reveal';
import { TechIcon } from '../../components/TechIcon/TechIcon';
import { cx } from '../../utils/classNames';
import styles from './SkillsSection.module.css';

export function SkillsSection() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <span className="section-eyebrow">Skills &amp; Tools</span>
            <h2 id="skills-heading" className="section-title">
              Technologies across mobile, web, APIs, and delivery.
            </h2>
          </header>
        </Reveal>

        <div className={styles.rows}>
          {SKILL_CATEGORIES.map((category, index) => (
            <Reveal key={category.id} delayMs={index * 50}>
              <div className={styles.row}>
                <h3 className={styles.rowLabel}>{category.title}</h3>
                <ul className={styles.chipList}>
                  {category.skills.map((skill) => (
                    <li key={skill.name} className={styles.chip}>
                      <TechIcon iconKey={skill.iconKey} size="sm" />
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal delayMs={SKILL_CATEGORIES.length * 50}>
            <div className={styles.row}>
              <h3 className={styles.rowLabel}>Engineering Practices</h3>
              <ul className={styles.chipList}>
                {ENGINEERING_PRACTICES.map((practice) => (
                  <li key={practice} className={cx(styles.chip, styles.practiceChip)}>
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
