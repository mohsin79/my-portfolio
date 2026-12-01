'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Wrapper that fades/slides its children in when scrolled into view. */
export default function Reveal({
  children,
  className = '',
  threshold = 0.12,
}: {
  children: ReactNode;
  className?: string;
  /** Share of the element that must be visible. Tall blocks need a smaller value. */
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      el.classList.add('is-visible');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} className={('reveal ' + className).trim()}>
      {children}
    </div>
  );
}
