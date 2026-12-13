import { LuExternalLink } from 'react-icons/lu';
import { PROJECTS } from '../../content/projects';
import { ProjectArtwork } from '../../components/ProjectArtwork/ProjectArtwork';
import { Reveal } from '../../components/Reveal/Reveal';
import { TechIcon } from '../../components/TechIcon/TechIcon';
import styles from './WorkSection.module.css';

export function WorkSection() {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <span className="section-eyebrow">Selected Work</span>
            <h2 id="work-heading" className="section-title">
              Production platforms shipped for web and mobile.
            </h2>
          </header>
        </Reveal>

        <div className={styles.projectList}>
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 60}>
              <article className={styles.card}>
                <div className={styles.leftCol}>
                  <ProjectArtwork artwork={project.artwork} />

                  <div className={styles.titleRow}>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <span className={styles.context}>{project.context}</span>
                  </div>

                  <p className={styles.role}>{project.role}</p>
                  <p className={styles.summary}>{project.summary}</p>

                  <ul className={styles.stackList} aria-label={`${project.title} technologies`}>
                    {project.stack.map((tech) => (
                      <li key={tech.name} className={styles.stackPill}>
                        <TechIcon iconKey={tech.iconKey} size="sm" />
                        <span>{tech.name}</span>
                      </li>
                    ))}
                  </ul>

                  {(project.liveUrl || project.repoUrl) && (
                    <div className={styles.linksRow}>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.projectLink}
                        >
                          <span>Visit {project.context}</span>
                          <LuExternalLink className={styles.linkIcon} aria-hidden="true" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.projectLink}
                        >
                          <span>Source repository</span>
                          <LuExternalLink className={styles.linkIcon} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className={styles.rightCol}>
                  <ul className={styles.highlights}>
                    {project.highlights.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className={styles.highlightItem}>
                        <span className={styles.bulletDot} aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
