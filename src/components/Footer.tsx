import { contact } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="footer">
      <span>© 2026 Mohsin Kamran — Riyadh, Saudi Arabia</span>
      <nav className="footer-links" aria-label="Footer">
        <a href={contact.cv} download>
          Download CV
        </a>
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={'mailto:' + contact.email}>Contact</a>
      </nav>
    </footer>
  );
}
