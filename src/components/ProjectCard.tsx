import Image from 'next/image';
import type { Project } from '@/lib/data';

export default function ProjectCard({ project }: { project: Project }) {
  const flagship = project.flagship ?? false;
  const highlight = project.highlight ?? false;
  const wide = flagship || highlight;
  const articleClass = ['card', wide ? 'card--flagship' : '', highlight ? 'card--highlight' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <article className={articleClass}>
      <div className="card-media">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1200}
          height={760}
          sizes={wide ? '(max-width: 720px) 100vw, 560px' : '(max-width: 720px) 100vw, 400px'}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div className="card-body">
        {project.badges && (
          <div className="chip-row">
            {project.badges.map((badge, i) => (
              <span key={badge} className={i === 0 ? 'chip chip--outline chip--accent' : 'chip chip--outline'}>
                {badge}
              </span>
            ))}
          </div>
        )}
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="chip-row">
          {project.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
        {project.links && (
          <div className="card-links">
            {project.links.map((link) => {
              const external = /^https?:\/\//.test(link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {link.label}
                  {!external && <span className="sr-only"> for {project.title}</span>} ↗
                </a>
              );
            })}
          </div>
        )}
        {project.footnote && <span className="card-note">{project.footnote}</span>}
      </div>
    </article>
  );
}
