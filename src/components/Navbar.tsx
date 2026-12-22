'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { contact } from '@/lib/data';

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
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const to = (hash: string) => (pathname === '/' ? hash : `/${hash}`);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    if (isOpen) {
      drawer.removeAttribute('inert');
      closeButtonRef.current?.focus();
      wasOpenRef.current = true;
    } else {
      drawer.setAttribute('inert', '');
      if (wasOpenRef.current) {
        burgerRef.current?.focus();
        wasOpenRef.current = false;
      }
    }
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);
  const closedTabIndex = isOpen ? undefined : -1;

  return (
    <>
      <nav className="nav">
        <a href={pathname === '/' ? '#home' : '/'} className="nav-logo" onClick={closeMenu}>
          MK<span>.</span>
        </a>

        <button
          ref={burgerRef}
          type="button"
          className={`nav-burger${isOpen ? ' is-open' : ''}`}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="nav-drawer"
          aria-hidden={isOpen}
          tabIndex={isOpen ? -1 : undefined}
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
          <a href={contact.cv} className="nav-cv" download>
            Download CV
          </a>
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

      <aside
        id="nav-drawer"
        ref={drawerRef}
        className={`nav-drawer${isOpen ? ' is-open' : ''}`}
        aria-hidden={!isOpen}
        {...(!isOpen ? ({ inert: '' } as Record<string, string>) : {})}
      >
        <div className="nav-drawer-head">
          <span className="nav-drawer-title">Menu</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="nav-drawer-close"
            aria-label="Close menu"
            tabIndex={closedTabIndex}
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
              tabIndex={closedTabIndex}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a
            href={contact.cv}
            className="nav-drawer-link"
            download
            tabIndex={closedTabIndex}
            onClick={closeMenu}
          >
            Download CV
          </a>
          <a
            href={contact.github}
            className="nav-drawer-link"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={closedTabIndex}
            onClick={closeMenu}
          >
            GitHub
          </a>
        </div>
      </aside>
    </>
  );
}
