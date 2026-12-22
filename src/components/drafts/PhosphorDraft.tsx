"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

import Aurora from "@/components/react-bits/Aurora"
import CountUp from "@/components/react-bits/CountUp"
import DecryptedText from "@/components/react-bits/DecryptedText"
import GradientText from "@/components/react-bits/GradientText"
import RotatingText from "@/components/react-bits/RotatingText"
import ScrollVelocity from "@/components/react-bits/ScrollVelocity"
import ShinyText from "@/components/react-bits/ShinyText"
import SpotlightCard from "@/components/react-bits/SpotlightCard"
import StarBorder from "@/components/react-bits/StarBorder"
import GlareHover from "@/components/react-bits/GlareHover"
import {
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
  heroLead,
  heroSub,
  marqueeItems,
  moreProjects,
  skillGroups,
  typedRoles,
  type Project,
} from "@/components/drafts/content"

const links = [
  { href: "#projects", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
]

function ProjectBlock({ project }: { project: Project }) {
  return (
    <SpotlightCard
      className={project.flagship ? "phosphor-card span-all" : "phosphor-card"}
      spotlightColor="rgba(223, 245, 106, 0.9)"
      theme="dark"
      borderGlow={0.8}
    >
      <article className="phosphor-card-inner">
        <div className="phosphor-card-media">
          <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
        <div className="phosphor-card-body">
          {project.badges ? (
            <div className="phosphor-badges">
              {project.badges.map((badge) => (
                <span key={badge}>{badge}</span>
              ))}
            </div>
          ) : null}
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="phosphor-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {project.links ? (
            <div className="phosphor-links-row">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} ↗
                </a>
              ))}
            </div>
          ) : null}
          {project.footnote ? <span className="phosphor-note mono">{project.footnote}</span> : null}
        </div>
      </article>
    </SpotlightCard>
  )
}

export default function PhosphorDraft() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <div className="phosphor">
      <a className="phosphor-skip" href="#content">
        Skip to content
      </a>
      <header className="phosphor-nav">
        <a className="phosphor-logo" href="#home">
          MK<span>.</span>
        </a>
        <nav className="phosphor-links" aria-label="Page sections">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="drafts-link" href="/drafts">
            All drafts
          </a>
        </nav>
        <button
          type="button"
          className="phosphor-burger"
          aria-expanded={open}
          aria-controls="phosphor-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true" />
          <span className="phosphor-sr">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </header>
      <nav id="phosphor-menu" className={open ? "phosphor-menu is-open" : "phosphor-menu"} aria-label="Mobile">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href="/drafts" onClick={() => setOpen(false)}>
          All drafts
        </a>
      </nav>

      <main id="content">
        <header className="phosphor-hero" id="home">
          <div className="phosphor-aurora" aria-hidden="true">
            <Aurora
              colorStops={["#0c1a12", "#9dbe3a", "#5a4fd4", "#9dbe3a"]}
              amplitude={0.9}
              blend={0.5}
              speed={0.55}
              brightness={0.55}
              layers={2}
              height={0.42}
              mouseInteraction
            />
          </div>
          <div className="phosphor-hero-grid">
            <div>
              <div className="phosphor-kicker mono">
                <ShinyText text={heroKicker} color="#dff56a" shineColor="#ffffff" speed={3.2} />
              </div>
              <h1 className="phosphor-title">
                <DecryptedText
                  text="Mohsin Kamran"
                  animateOn="hover"
                  sequential
                  speed={18}
                  maxIterations={4}
                  parentClassName="phosphor-name"
                  encryptedClassName="mono"
                />
                <span className="phosphor-lead">{heroLead}</span>
                <RotatingText
                  texts={[...typedRoles]}
                  effect="blur"
                  rotationInterval={2600}
                  mainClassName="phosphor-rotate"
                  blur={6}
                />
              </h1>
              <p className="phosphor-sub">{heroSub}</p>
              <div className="phosphor-actions">
                <StarBorder as="a" href="#projects" color="#dff56a" theme="dark" radius={999} thickness={1.5}>
                  View my work
                </StarBorder>
                <a className="phosphor-ghost" href={"mailto:" + contact.email}>
                  Get in touch
                </a>
              </div>
              <div className="phosphor-stats">
                <div>
                  <strong>
                    <CountUp to={6} suffix="+" />
                  </strong>
                  <span>Years experience</span>
                </div>
                <div>
                  <strong>
                    <CountUp to={4} />
                  </strong>
                  <span>Platforms — web, mobile, desktop, AI</span>
                </div>
                <div>
                  <strong>
                    <CountUp to={8} suffix="+" />
                  </strong>
                  <span>Products shipped</span>
                </div>
              </div>
            </div>
            <div className="phosphor-photo">
              <GlareHover width="100%" borderRadius="28px" glareColor="#dff56a" glareOpacity={0.4} background="#0c0e12">
                <Image
                  src="/images/mohsin.png"
                  alt="Mohsin Kamran"
                  width={720}
                  height={860}
                  priority
                  className="phosphor-portrait"
                />
              </GlareHover>
              <div className="phosphor-floats mono">
                <span>⚛ React · React Native</span>
                <span>✳ Claude API · n8n</span>
              </div>
            </div>
          </div>
        </header>

        <div className="phosphor-velocity" aria-label="Tools">
          <ScrollVelocity
            texts={[marqueeItems.join("   ·   "), [...marqueeItems].reverse().join("   ·   ")]}
            velocity={28}
            fadeEdges
            pauseOnHover
            fontSize="clamp(20px, 3vw, 36px)"
            color="#dff56a"
            numCopies={4}
          />
        </div>

        <section className="phosphor-section" id="about">
          <div className="phosphor-about">
            <div className="phosphor-label mono">01 — ABOUT</div>
            <div>
              <h2 className="phosphor-h2">
                From pixel-perfect frontends to{" "}
                <GradientText colors={["#dff56a", "#ffffff", "#9b8cff"]} animationSpeed={6}>
                  autonomous AI workflows.
                </GradientText>
              </h2>
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="phosphor-section" id="projects">
          <div className="phosphor-label mono">02 — FEATURED WORK</div>
          <h2 className="phosphor-h2">Things I&apos;ve shipped</h2>
          <div className="phosphor-projects">
            {[...featuredProjects, ...moreProjects].map((project) => (
              <ProjectBlock key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section className="phosphor-section" id="ai">
          <div className="phosphor-label mono">03 — AI &amp; AUTOMATION</div>
          <h2 className="phosphor-h2">Agents that do real work</h2>
          <p className="phosphor-sub">{aiIntro}</p>
          <div className="phosphor-ai">
            {aiShowcase.map((item) => (
              <article key={item.n}>
                <div className="n mono">{item.n}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="phosphor-section" id="experience">
          <div className="phosphor-label mono">04 — EXPERIENCE</div>
          <h2 className="phosphor-h2">Where I&apos;ve led</h2>
          {experience.map((job, index) => (
            <article className="phosphor-job" key={job.role}>
              <div className="phosphor-rail">
                <span className={job.current ? "phosphor-dot on" : "phosphor-dot"} />
                {index < experience.length - 1 ? <span className="phosphor-line" /> : null}
              </div>
              <div>
                <h3>{job.role}</h3>
                <div className={job.current ? "when mono on" : "when mono"}>{job.period}</div>
                <ul>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="phosphor-section" id="skills">
          <div className="phosphor-label mono">05 — SKILLS &amp; TOOLS</div>
          <h2 className="phosphor-h2">The stack</h2>
          <div className="phosphor-skills">
            {skillGroups.map((group) => (
              <article className="phosphor-skill" key={group.title}>
                <h3 className="mono">{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="phosphor-section" id="education">
          <div className="phosphor-label mono">06 — EDUCATION &amp; CERTIFICATIONS</div>
          <div className="phosphor-edu">
            {education.map((entry) => (
              <article key={entry.k}>
                <div className="k mono">{entry.k}</div>
                <div className="v">{entry.v}</div>
                <div className="d">{entry.d}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="phosphor-section phosphor-contact" id="contact">
          <div className="phosphor-label mono">07 — CONTACT</div>
          <h2 className="phosphor-h2">{contactLead}</h2>
          <p>{contactBody}</p>
          <div className="phosphor-actions">
            <StarBorder as="a" href={"mailto:" + contact.email} color="#dff56a" theme="dark" radius={999}>
              {contact.email}
            </StarBorder>
            <a className="phosphor-ghost" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </section>
      </main>
      <footer className="phosphor-footer mono">
        <span>{footerLine}</span>
        <a href="/drafts">Compare drafts</a>
      </footer>
    </div>
  )
}
