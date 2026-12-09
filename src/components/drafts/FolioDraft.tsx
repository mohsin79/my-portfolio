"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

import BlurText from "@/components/react-bits/BlurText"
import FadeContent from "@/components/react-bits/FadeContent"
import GlareHover from "@/components/react-bits/GlareHover"
import Noise from "@/components/react-bits/Noise"
import {
  aboutLead,
  aboutParagraphs,
  aiIntro,
  aiShowcase,
  contact,
  contactBody,
  contactLead,
  education,
  experience,
  featuredProjects,
  footerLine,
  heroKicker,
  heroSub,
  marqueeItems,
  moreProjects,
  skillGroups,
  typedRoles,
  type Project,
} from "@/components/drafts/content"

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
]

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <FadeContent effect="fade" blur={2} duration={0.6} once className="folio-project">
      <div className="folio-num serif">{String(index + 1).padStart(2, "0")}</div>
      <div>
        {project.badges ? <div className="folio-tags">{project.badges.join(" · ")}</div> : null}
        <h3 className="serif">{project.title}</h3>
        <p>{project.description}</p>
        <div className="folio-tags">{project.tags.join(" · ")}</div>
        {project.links ? (
          <div className="folio-project-links">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
        {project.footnote ? <span className="folio-note">{project.footnote}</span> : null}
      </div>
      <figure className="folio-figure">
        <GlareHover width="100%" borderRadius="2px" glareColor="#fff8ee" glareOpacity={0.55} background="transparent" borderColor="transparent">
          <Image src={project.image} alt={project.imageAlt} width={900} height={620} className="folio-shot" />
        </GlareHover>
      </figure>
    </FadeContent>
  )
}

export default function FolioDraft() {
  const [open, setOpen] = useState(false)
  const projects = [...featuredProjects, ...moreProjects]

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <div className="folio">
      <Noise opacity={0.16} blendMode="multiply" fixed fps={8} scanlines={0} scratches={0} dust={0} flicker={0} />
      <a className="folio-skip" href="#content">
        Skip to content
      </a>
      <div className="folio-top">
        <span>Mohsin Kamran · Riyadh</span>
        <span style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <a href="/drafts">Drafts</a>
          <button type="button" className="folio-burger" aria-expanded={open} aria-controls="folio-menu" onClick={() => setOpen((value) => !value)}>
            {open ? "Close" : "Menu"}
          </button>
        </span>
      </div>
      <nav className="folio-nav" aria-label="Page sections">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <nav id="folio-menu" className={open ? "folio-menu is-open" : "folio-menu"} aria-label="Mobile">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>

      <main id="content">
        <header className="folio-hero" id="home">
          <FadeContent effect="fade" blur={6} duration={0.8} trigger="mount">
            <div className="folio-kicker">{heroKicker}</div>
            <BlurText
              as="h1"
              text="Mohsin Kamran"
              className="folio-name serif"
              animateBy="words"
              effect="focus"
              blur={8}
              distance={18}
              delay={90}
              trigger="load"
            />
            <div className="folio-hero-grid">
              <div>
                <p className="folio-lede serif">{aboutLead}</p>
                <p className="folio-sub">{heroSub}</p>
                <ul className="folio-roles serif">
                  {typedRoles.map((role) => (
                    <li key={role}>{role}</li>
                  ))}
                </ul>
              </div>
              <div className="folio-portrait-wrap">
                <GlareHover width="100%" borderRadius="2px" glareOpacity={0.35} glareColor="#fffaf3" background="transparent">
                  <Image src="/images/mohsin.png" alt="Mohsin Kamran" width={720} height={860} priority className="folio-portrait" />
                </GlareHover>
                <div className="folio-caption">Open to opportunities</div>
              </div>
            </div>
            <div className="folio-meta serif">
              <div>
                <strong>6+</strong>
                <span>Years experience</span>
              </div>
              <div>
                <strong>4</strong>
                <span>Platforms — web, mobile, desktop, AI</span>
              </div>
              <div>
                <strong>8+</strong>
                <span>Products shipped</span>
              </div>
            </div>
          </FadeContent>
        </header>
        <p className="folio-tools">{marqueeItems.join("  ·  ")}</p>

        <section className="folio-section" id="about">
          <FadeContent effect="fade" blur={3} duration={0.7} once>
            <div className="folio-label">01 — About</div>
            <div className="folio-copy">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </FadeContent>
        </section>

        <section className="folio-section" id="work">
          <div className="folio-label">02 — Featured work</div>
          <h2 className="folio-h2 serif">Things I&apos;ve shipped</h2>
          {projects.map((project, index) => (
            <ProjectRow key={project.title} project={project} index={index} />
          ))}
        </section>

        <section className="folio-section" id="ai">
          <FadeContent effect="fade" blur={3} duration={0.7} once>
            <div className="folio-label">03 — AI & automation</div>
            <h2 className="folio-h2 serif">Agents that do real work</h2>
            <p className="folio-sub" style={{ marginBottom: 22 }}>
              {aiIntro}
            </p>
            <div className="folio-ai">
              {aiShowcase.map((item) => (
                <article key={item.n}>
                  <div className="n">{item.n}</div>
                  <h3 className="serif">{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </FadeContent>
        </section>

        <section className="folio-section" id="experience">
          <div className="folio-label">04 — Experience</div>
          <h2 className="folio-h2 serif">Where I&apos;ve led</h2>
          {experience.map((job) => (
            <FadeContent key={job.role} effect="fade" blur={2} duration={0.55} once className="folio-job">
              <div>
                <div className={job.current ? "when on" : "when"}>{job.period}</div>
              </div>
              <div>
                <h3 className="serif">{job.role}</h3>
                <ul>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </FadeContent>
          ))}
        </section>

        <section className="folio-section" id="skills">
          <FadeContent effect="fade" blur={2} duration={0.6} once>
            <div className="folio-label">05 — Skills & tools</div>
            <h2 className="folio-h2 serif">The stack</h2>
            <div className="folio-skills">
              {skillGroups.map((group) => (
                <article key={group.title}>
                  <h3>{group.title}</h3>
                  <p className="serif">{group.items.join(", ")}</p>
                </article>
              ))}
            </div>
          </FadeContent>
        </section>

        <section className="folio-section" id="education">
          <div className="folio-label">06 — Education & certifications</div>
          <div className="folio-edu">
            {education.map((entry) => (
              <article key={entry.k}>
                <div className="k">{entry.k}</div>
                <div className="v serif">{entry.v}</div>
                <div className="d">{entry.d}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="folio-section folio-contact" id="contact">
          <FadeContent effect="fade" blur={4} duration={0.7} once>
            <div className="folio-label">07 — Contact</div>
            <h2 className="folio-h2 serif">{contactLead}</h2>
            <p className="folio-sub">{contactBody}</p>
            <div className="folio-actions serif">
              <a href={"mailto:" + contact.email}>{contact.email}</a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </FadeContent>
        </section>
      </main>
      <footer className="folio-footer">
        <span>{footerLine}</span>
        <a href="/drafts">Compare drafts</a>
      </footer>
    </div>
  )
}
