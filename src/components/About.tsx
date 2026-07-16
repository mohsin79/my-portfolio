import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="section">
      <Reveal>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(28px, 4vw, 60px)' }}>
          <div className="section-label">01 — ABOUT</div>
          <div style={{ flex: '1 1 520px', minWidth: 280 }}>
            <h2 className="section-title" style={{ marginBottom: 18, lineHeight: 1.15 }}>
              From pixel-perfect frontends to autonomous AI workflows.
            </h2>
            <p style={{ marginBottom: 16, fontSize: 17, lineHeight: 1.75, color: 'var(--text-2)' }}>
              I&apos;m a Tech Lead at TM Technology in Riyadh, where I own architecture, delivery and
              engineering standards for AI-powered mobile, web, desktop and automation products. Before
              that I led teams at Logiciel Services building high-traffic trading and risk-assessment
              platforms.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.75, color: 'var(--text-2)' }}>
              My sweet spot is where solid frontend engineering meets applied AI: React ecosystems,
              component-driven architecture, and Claude-powered agents that email clients, qualify
              leads, generate reports and automate the boring parts of business.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
