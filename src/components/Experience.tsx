import Reveal from './Reveal';
import { experience } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-head" style={{ marginBottom: 40 }}>
          <div className="section-label">04 — EXPERIENCE</div>
          <h2 className="section-title">Where I&apos;ve led</h2>
        </div>
        {experience.map((job, index) => (
          <Reveal key={job.role}>
            <div className="xp-item">
              <div className="xp-rail">
                <span className={job.current ? 'xp-dot xp-dot--current' : 'xp-dot'} />
                {index < experience.length - 1 && <span className="xp-line" />}
              </div>
              <div style={{ flex: 1 }}>
                <div className="xp-head">
                  <h3>{job.role}</h3>
                  <span className={job.current ? 'xp-period xp-period--current' : 'xp-period'}>{job.period}</span>
                </div>
                <ul className="xp-bullets">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
