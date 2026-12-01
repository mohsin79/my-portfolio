'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '#projects', label: 'Work' },
  { href: '#ai', label: 'AI & Automation' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact', cta: true },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const to = (hash: string) => (pathname === '/' ? hash : `/${hash}`);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <nav className="nav">
        <a href={pathname === '/' ? '#home' : '/'} className="nav-logo" onClick={closeMenu}>
          MK<span>.</span>
        </a>

        <button
          type="button"
          className={`nav-burger${isOpen ? ' is-open' : ''}`}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className="nav-links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={to(link.href)}
              className={link.cta ? 'nav-cta' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {isOpen && (
        <button
          type="button"
          className="nav-overlay"
          aria-label="Close menu"
          onClick={closeMenu}
        />
      )}

      <aside className={`nav-drawer${isOpen ? ' is-open' : ''}`} aria-hidden={!isOpen}>
        <div className="nav-drawer-head">
          <span className="nav-drawer-title">Menu</span>
          <button
            type="button"
            className="nav-drawer-close"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <span />
            <span />
          </button>
        </div>

        <div className="nav-drawer-links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={to(link.href)}
              className={link.cta ? 'nav-drawer-cta' : 'nav-drawer-link'}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
        </div>
      </aside>
    </>
  );
}
