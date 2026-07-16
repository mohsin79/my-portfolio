import { Fragment } from 'react';
import { marqueeItems } from '@/lib/data';

export default function TechMarquee() {
  const run = (keyPrefix: string) =>
    marqueeItems.map((item, i) => (
      <Fragment key={keyPrefix + i}>
        <span>{item}</span>
        <span className={i % 2 === 0 ? 'sep-a' : 'sep-b'}>✦</span>
      </Fragment>
    ));

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {run('a')}
        {run('b')}
      </div>
    </div>
  );
}
