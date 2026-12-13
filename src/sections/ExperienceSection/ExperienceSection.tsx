import { EXPERIENCES } from '../../content/experience';
import { Reveal } from '../../components/Reveal/Reveal';
import { Timeline, type TimelineEntry } from '../../components/Timeline/Timeline';

export function ExperienceSection() {
  const entries: TimelineEntry[] = EXPERIENCES.map((item) => ({
    id: item.id,
    title: item.role,
    organization: item.organization,
    meta: `${item.period} · ${item.location}`,
    isHighlighted: item.isCurrent,
    bullets: item.bullets,
  }));

  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <span className="section-eyebrow">Experience</span>
            <h2 id="experience-heading" className="section-title">
              Industry engineering experience.
            </h2>
          </header>
        </Reveal>

        <Timeline entries={entries} />
      </div>
    </section>
  );
}
