import { contact } from '@/lib/data';

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="contact-inner">
        <div className="section-label">07 — CONTACT</div>
        <h2>
          Let&apos;s build something <span className="gradient-text">intelligent</span>.
        </h2>
        <p>Open to leadership roles and select consulting engagements — web, mobile, and AI automation.</p>
        <div className="contact-actions">
          <a href={'mailto:' + contact.email} className="btn btn--primary">
            {contact.email}
          </a>
          <a href={contact.cv} className="btn btn--ghost" download>
            Download CV
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            LinkedIn ↗
          </a>
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}
