import Reveal from './Reveal';
import { aiShowcase } from '@/lib/data';

export default function AiShowcase() {
  return (
    <section id="ai" className="section ai-section">
      <div className="container">
        <div className="section-head" style={{ marginBottom: 14 }}>
          <div className="section-label section-label--violet">03 — AI &amp; AUTOMATION</div>
          <h2 className="section-title">Agents that do real work</h2>
        </div>
        <p style={{ marginBottom: 36, maxWidth: 640, color: 'var(--text-2)', fontSize: 17, lineHeight: 1.7 }}>
          I design and ship LLM-powered systems that plug into the tools businesses already use —
          Gmail, Jira, Slack, CRMs, Sheets, Airtable.
        </p>
        <div className="ai-grid">
          {aiShowcase.map((item) => (
            <Reveal key={item.n}>
              <div className="ai-card">
                <div className="n">{item.n}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
