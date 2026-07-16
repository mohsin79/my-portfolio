import Reveal from './Reveal';

const entries = [
  { k: 'DEGREE', v: 'BSc Computer Science', d: 'Sir Syed University of Engineering & Technology, Karachi, Pakistan · 2016 — 2020' },
  { k: 'CERTIFICATION', v: 'HackerRank React Certification', d: 'November 2022' },
  { k: 'LANGUAGES', v: 'English & Urdu', d: 'English — Proficient · Urdu — Native' },
];

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-label">06 — EDUCATION &amp; CERTIFICATIONS</div>
        </div>
        <div className="edu-grid">
          {entries.map((entry) => (
            <Reveal key={entry.k}>
              <div className="edu-card">
                <div className="k">{entry.k}</div>
                <div className="v">{entry.v}</div>
                <div className="d">{entry.d}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
