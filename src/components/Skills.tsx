import Reveal from './Reveal';
import { skillGroups } from '@/lib/data';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-label">05 — SKILLS &amp; TOOLS</div>
          <h2 className="section-title">The stack</h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <Reveal key={group.title}>
              <div className="skill-card">
                <div className="t">{group.title}</div>
                <div className="chip-row">
                  {group.items.map((item) => (
                    <span key={item} className="skill-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
