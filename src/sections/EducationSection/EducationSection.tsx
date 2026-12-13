import { EDUCATION } from '../../content/education';
import { Reveal } from '../../components/Reveal/Reveal';
import { Timeline, type TimelineEntry } from '../../components/Timeline/Timeline';

export function EducationSection() {
  const entries: TimelineEntry[] = EDUCATION.map((item) => ({
    id: item.id,
    title: item.degree,
    organization: item.institution,
    meta: item.location ? `${item.period} · ${item.location}` : item.period,
    isHighlighted: item.isLatest,
    note: item.gradeOrNote,
  }));

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <span className="section-eyebrow">Education &amp; Training</span>
            <h2 id="education-heading" className="section-title">
              Academic foundation and full stack training.
            </h2>
          </header>
        </Reveal>

        <Timeline entries={entries} />
      </div>
    </section>
  );
}
