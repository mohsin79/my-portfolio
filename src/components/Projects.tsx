import Reveal from './Reveal';
import ProjectCard from './ProjectCard';
import { featuredProjects, moreProjects } from '@/lib/data';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-label">02 — FEATURED WORK</div>
          <h2 className="section-title">Things I&apos;ve shipped</h2>
        </div>
        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <Reveal key={project.title} className={project.flagship || project.highlight ? 'grid-span-all' : ''}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
        <div className="projects-grid projects-grid--more">
          {moreProjects.map((project) => (
            <Reveal key={project.title}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
