import Image from 'next/image';
import Typewriter from './Typewriter';
import TechMarquee from './TechMarquee';
import { contact, typedRoles } from '@/lib/data';

export default function Hero() {
  return (
    <header id="home" className="hero">
      <div className="hero-glow" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="hero-badge">
            <i />
            OPEN TO OPPORTUNITIES
          </div>
          <div className="hero-kicker">TECH LEAD · SOFTWARE ARCHITECT · RIYADH, KSA</div>
          <h1 className="hero-title">
            I build products that
            <br />
            <Typewriter phrases={typedRoles} />
            <span className="hero-caret" />
          </h1>
          <p className="hero-sub">
            Mohsin Kamran — 6+ years shipping web, mobile, desktop and LLM-powered automation across
            ecommerce, fintech and enterprise. I lead teams from architecture to release.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn--primary">
              View my work ↓
            </a>
            <a href={contact.cv} className="btn btn--ghost" download>
              Download CV
            </a>
            <a href={'mailto:' + contact.email} className="btn btn--ghost">
              Get in touch
            </a>
          </div>
          <div className="hero-social">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
          <div className="hero-stats">
            <div>
              <strong>6+</strong>
              <small>Years experience</small>
            </div>
            <div>
              <strong>4</strong>
              <small>Platforms — web, mobile, desktop, AI</small>
            </div>
            <div>
              <strong>8+</strong>
              <small>Products shipped</small>
            </div>
          </div>
        </div>
        <div className="hero-photo">
          <div className="hero-photo-glow" />
          <div className="hero-photo-frame">
            <Image
              src="/images/mohsin.webp"
              alt="Mohsin Kamran"
              width={400}
              height={400}
              sizes="(max-width: 720px) 280px, 380px"
              priority
            />
            <div className="hero-float hero-float--tr">⚛ React · React Native</div>
            <div className="hero-float hero-float--bl">✳ Claude API · n8n</div>
          </div>
        </div>
      </div>
      <div className="container">
        <TechMarquee />
      </div>
    </header>
  );
}
