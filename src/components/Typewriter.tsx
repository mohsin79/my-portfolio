'use client';

import { useEffect, useState } from 'react';

const TYPE_MS = 55;
const DELETE_MS = 28;
const HOLD_MS = 2200;
const GAP_MS = 350;

/** Cycles through phrases with a type/delete effect. */
export default function Typewriter({ phrases }: { phrases: string[] }) {
  const [text, setText] = useState('');

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let index = 0;
    let chars = 0;
    let deleting = false;

    const tick = () => {
      const phrase = phrases[index % phrases.length];
      chars += deleting ? -1 : 1;
      setText(phrase.slice(0, chars));
      if (!deleting && chars >= phrase.length) {
        deleting = true;
        timer = setTimeout(tick, HOLD_MS);
      } else if (deleting && chars <= 0) {
        deleting = false;
        index += 1;
        timer = setTimeout(tick, GAP_MS);
      } else {
        timer = setTimeout(tick, deleting ? DELETE_MS : TYPE_MS);
      }
    };

    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [phrases]);

  return <span className="gradient-text">{text}</span>;
}
