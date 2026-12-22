import Image from 'next/image';
import Reveal from './Reveal';
import type { CaseAction, CaseSection, CaseStudy, Shot } from '@/lib/case-studies';

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

function ActionLink({ action }: { action: CaseAction }) {
  const external = isExternal(action.href);
  return (
    <a
      className={action.variant === 'primary' ? 'btn btn--primary' : 'btn btn--ghost'}
      href={action.href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {action.label}
    </a>
  );
}

function ShotFigure({ shot, sizes, priority = false }: { shot: Shot; sizes: string; priority?: boolean }) {
  return (
    <figure className={shot.wide ? 'case-shot case-shot--wide' : 'case-shot'}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
        style={{ width: '100%', height: 'auto' }}
      />
      <figcaption>{shot.caption}</figcaption>
    </figure>
  );
}

function Prose({ paragraphs }: { paragraphs?: string[] }) {
  if (!paragraphs?.length) return null;
  return (
    <div className="case-prose">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

function SectionBlock({ section }: { section: CaseSection }) {
  if (section.kind === 'roles') {
    return (
      <section id={section.id} className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-label">{section.label}</div>
            <h2 className="section-title">{section.title}</h2>
          </div>
          <Prose paragraphs={section.intro} />
          <div className="case-roles">
            {section.roles.map((role) => (
              <article key={role.title} className="case-role">
                <h3>{role.title}</h3>
                <ul>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.kind === 'tech') {
    return (
      <section id={section.id} className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-label">{section.label}</div>
            <h2 className="section-title">{section.title}</h2>
          </div>
          <Prose paragraphs={section.intro} />
          <ul className="chip-row case-tech">
            {section.items.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  const sizes =
    section.layout === 'stack' ? '(max-width: 1160px) 92vw, 1100px' : '(max-width: 840px) 92vw, 540px';

  return (
    <section id={section.id} className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-label">{section.label}</div>
          <h2 className="section-title">{section.title}</h2>
        </div>
        <Prose paragraphs={section.intro} />
        {section.legend && (
          <ul className="status-legend">
            {section.legend.map((item) => (
              <li key={item.label}>
                <span className="status-dot" style={{ background: item.color }} aria-hidden="true" />
                {item.label}
              </li>
            ))}
          </ul>
        )}
        {section.points && (
          <ul className="case-points">
            {section.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <div className={section.layout === 'grid' ? 'case-gallery case-gallery--grid' : 'case-gallery'}>
          {section.shots.map((item) => (
            <ShotFigure
              key={item.src}
              shot={item}
              sizes={item.wide ? '(max-width: 1160px) 92vw, 1100px' : sizes}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CaseStudyView({ study }: { study: CaseStudy }) {
  return (
    <article>
      <Reveal>
        <header className="section case-top">
          <div className="container">
            <a className="case-back" href="/#projects">
              ← All work
            </a>
            <div className="section-label">{study.kicker}</div>
            <h1 className="case-title">{study.title}</h1>
            <p className="case-lede">{study.lede}</p>
            <ul className="chip-row case-chips">
              {study.chips.map((chip, index) => (
                <li
                  key={chip}
                  className={
                    study.featured && index === 0
                      ? 'chip chip--outline chip--accent'
                      : 'chip chip--outline'
                  }
                >
                  {chip}
                </li>
              ))}
            </ul>
            {study.actions.length > 0 && (
              <div className="hero-actions">
                {study.actions.map((action) => (
                  <ActionLink key={action.href} action={action} />
                ))}
              </div>
            )}
            <figure id={study.heroAnchor} className="case-hero-media">
              <Image
                src={study.hero.src}
                alt={study.hero.alt}
                width={study.hero.width}
                height={study.hero.height}
                priority
                sizes="(max-width: 1160px) 92vw, 1100px"
                style={{ width: '100%', height: 'auto' }}
              />
              <figcaption>{study.hero.caption}</figcaption>
            </figure>
          </div>
        </header>
      </Reveal>

      {study.sections.map((section) => (
        <Reveal key={section.title} threshold={0.01}>
          <SectionBlock section={section} />
        </Reveal>
      ))}

      <Reveal>
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-label">LINKS</div>
              <h2 className="section-title">
                {study.actions.some((action) => isExternal(action.href)) ? 'Open it' : 'More work'}
              </h2>
            </div>
            <div className="hero-actions">
              {study.actions
                .filter((action) => isExternal(action.href))
                .map((action) => (
                  <ActionLink key={action.href} action={{ ...action, variant: 'primary' }} />
                ))}
              <a className="btn btn--ghost" href="/#projects">
                ← All work
              </a>
            </div>
          </div>
        </section>
      </Reveal>
    </article>
  );
}
