"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Bot, MessagesSquare, Sparkles, Workflow } from "lucide-react"

import { AnimatedGradientText } from "@/components/magicui/animated-gradient-text"
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text"
import { AuroraText } from "@/components/magicui/aurora-text"
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid"
import { BlurFade } from "@/components/magicui/blur-fade"
import { BorderBeam } from "@/components/magicui/border-beam"
import { MagicCard } from "@/components/magicui/magic-card"
import { Marquee } from "@/components/magicui/marquee"
import { NumberTicker } from "@/components/magicui/number-ticker"
import { ShimmerButton } from "@/components/magicui/shimmer-button"
import { TextAnimate } from "@/components/magicui/text-animate"
import { WordRotate } from "@/components/magicui/word-rotate"
import { AnimatedNavbar } from "@/components/uitripled/animated-navbar"
import { FeatureCardsBlock } from "@/components/uitripled/feature-cards"
import { GlassmorphismCTABlock } from "@/components/uitripled/glassmorphism-cta"
import { GlassmorphismHeroBlock } from "@/components/uitripled/glassmorphism-hero"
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
  heroLead,
  heroSub,
  marqueeItems,
  moreProjects,
  skillGroups,
  typedRoles,
  type Project,
} from "@/components/drafts/content"

const navItems = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#ai", label: "AI" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
]

const aiIcons = [Sparkles, Bot, Workflow, MessagesSquare]

function spanFor(project: Project, pool: "featured" | "more") {
  if (project.flagship) return "col-span-1 md:col-span-2 lg:col-span-6"
  if (pool === "featured") return "col-span-1 lg:col-span-2"
  return "col-span-1 md:col-span-1 lg:col-span-3"
}

function WorkCard({ project, pool }: { project: Project; pool: "featured" | "more" }) {
  const primary = project.links?.[0]
  return (
    <BentoCard
      name={project.title}
      description={project.description}
      className={spanFor(project, pool)}
      href={primary?.href}
      cta={primary?.label}
      background={
        <div className="relative h-44 w-full sm:h-52">
          <Image src={project.image} alt={project.imageAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-1.5 p-3">
            {project.badges?.map((badge) => (
              <span key={badge} className="rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-slate-800">
                {badge}
              </span>
            ))}
          </div>
        </div>
      }
    >
      <div className="flex flex-wrap gap-1.5 px-4 pb-2">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700">
            {tag}
          </span>
        ))}
      </div>
      {project.links && project.links.length > 1 ? (
        <div className="flex flex-wrap gap-3 px-4 pb-4 text-sm font-medium">
          {project.links.slice(1).map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-indigo-700 underline-offset-4 hover:underline">
              {link.label} ↗
            </a>
          ))}
        </div>
      ) : null}
      {project.footnote ? <p className="px-4 pb-4 text-xs tracking-wide text-slate-500 uppercase">{project.footnote}</p> : null}
      {project.flagship ? <BorderBeam size={180} duration={10} colorFrom="#6366f1" colorTo="#22d3ee" /> : null}
    </BentoCard>
  )
}

export default function AtelierDraft() {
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
    <div className="atelier min-h-screen bg-[#f4f6fb] text-slate-950">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[80] focus:rounded-md focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <header className="fixed top-3 right-3 left-3 z-50 mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/75 px-3 py-2 shadow-lg shadow-slate-900/5 backdrop-blur-xl sm:top-4 sm:right-5 sm:left-5 sm:px-4">
        <a href="#home" className="px-2 text-sm font-semibold tracking-tight text-slate-950">
          Mohsin Kamran
        </a>
        <AnimatedNavbar items={navItems} className="hidden lg:block" />
        <div className="flex items-center gap-2">
          <ShimmerButton href="#contact" className="hidden px-4 py-2 text-sm sm:inline-flex" background="#111827" shimmerColor="#c7d2fe">
            Contact
          </ShimmerButton>
          <a href="/drafts" className="hidden text-sm text-slate-600 md:inline">
            Drafts
          </a>
          <button
            type="button"
            className="inline-flex h-10 items-center rounded-full border border-slate-200 bg-white px-3 text-sm font-medium lg:hidden"
            aria-expanded={open}
            aria-controls="atelier-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      {open ? (
        <nav id="atelier-menu" className="fixed top-20 right-3 left-3 z-40 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl lg:hidden" aria-label="Mobile">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="block rounded-xl px-3 py-3 text-base text-slate-800" onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="/drafts" className="block rounded-xl px-3 py-3 text-base text-slate-800" onClick={() => setOpen(false)}>
            All drafts
          </a>
          <a href={"mailto:" + contact.email} className="block rounded-xl px-3 py-3 text-base text-indigo-700" onClick={() => setOpen(false)}>
            {contact.email}
          </a>
        </nav>
      ) : null}

      <main id="content">
        <div id="home">
          <GlassmorphismHeroBlock
            badge={
              <AnimatedShinyText className="text-sm font-medium text-slate-800">Open to opportunities</AnimatedShinyText>
            }
            title={
              <>
                <span className="block">
                  <AuroraText colors={["#312e81", "#4f46e5", "#0891b2", "#312e81"]}>Mohsin Kamran</AuroraText>
                </span>
                <span className="mt-4 block text-[0.38em] font-medium tracking-tight text-slate-600 sm:text-[0.34em]">
                  {heroLead}
                </span>
                <WordRotate
                  words={[...typedRoles]}
                  duration={2400}
                  className="text-[0.4em] font-semibold text-indigo-700 sm:text-[0.36em]"
                />
              </>
            }
            description={heroSub}
            primary={{ label: "View my work", href: "#work" }}
            secondary={{ label: "Get in touch", href: "mailto:" + contact.email }}
            media={
              <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-slate-200 sm:h-28 sm:w-28">
                <Image src="/images/mohsin.png" alt="Mohsin Kamran" width={220} height={220} priority className="h-full w-full object-cover" />
              </div>
            }
          >
            <dl className="grid w-full max-w-xl grid-cols-3 gap-3 pt-4 text-center sm:gap-6">
              <div>
                <dd className="text-3xl font-semibold tracking-tight text-slate-950">
                  <NumberTicker value={6} className="text-slate-950" />+
                </dd>
                <dt className="text-xs leading-snug text-slate-600 sm:text-sm">Years experience</dt>
              </div>
              <div>
                <dd className="text-3xl font-semibold tracking-tight">
                  <NumberTicker value={4} className="text-slate-950" />
                </dd>
                <dt className="text-xs leading-snug text-slate-600 sm:text-sm">Platforms — web, mobile, desktop, AI</dt>
              </div>
              <div>
                <dd className="text-3xl font-semibold tracking-tight">
                  <NumberTicker value={8} className="text-slate-950" />+
                </dd>
                <dt className="text-xs leading-snug text-slate-600 sm:text-sm">Products shipped</dt>
              </div>
            </dl>
          </GlassmorphismHeroBlock>
        </div>

        <div className="border-y border-slate-200/80 bg-white/60">
          <Marquee pauseOnHover className="py-4 [--duration:36s]">
            {marqueeItems.map((item) => (
              <span key={item} className="mx-3 text-sm font-medium tracking-wide text-slate-500 uppercase">
                {item}
              </span>
            ))}
          </Marquee>
        </div>

        <section id="about" className="scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <BlurFade inView>
              <p className="text-xs font-semibold tracking-[0.18em] text-indigo-700 uppercase">01 — About</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-balance text-slate-950 md:text-5xl">
                <TextAnimate as="span" by="word" animation="blurInUp" once startOnView>
                  From pixel-perfect frontends to autonomous AI workflows.
                </TextAnimate>
              </h2>
            </BlurFade>
            <BlurFade inView delay={0.08}>
              <div className="space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </BlurFade>
          </div>
        </section>

        <section id="work" className="scroll-mt-28 px-5 pb-8 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <BlurFade inView>
              <p className="text-xs font-semibold tracking-[0.18em] text-indigo-700 uppercase">02 — Featured work</p>
              <h2 className="mt-3 mb-8 text-4xl font-semibold tracking-tight md:text-5xl">Things I&apos;ve shipped</h2>
            </BlurFade>
            <BentoGrid className="auto-rows-auto grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
              {featuredProjects.map((project) => (
                <WorkCard key={project.title} project={project} pool="featured" />
              ))}
              {moreProjects.map((project) => (
                <WorkCard key={project.title} project={project} pool="more" />
              ))}
            </BentoGrid>
          </div>
        </section>

        <FeatureCardsBlock
          eyebrow="03 — AI & automation"
          title="Agents that do real work"
          intro={aiIntro}
          features={aiShowcase.map((item, index) => ({
            title: item.title,
            description: item.text,
            icon: aiIcons[index] ?? Sparkles,
          }))}
        />

        <section id="experience" className="scroll-mt-28 px-5 py-8 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-indigo-700 uppercase">04 — Experience</p>
            <h2 className="mt-3 mb-8 text-4xl font-semibold tracking-tight md:text-5xl">Where I&apos;ve led</h2>
            <div className="space-y-4">
              {experience.map((job) => (
                <BlurFade key={job.role} inView>
                  <article className="rounded-3xl border border-white/80 bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h3>
                      <p className={job.current ? "text-sm font-medium text-indigo-700" : "text-sm text-slate-500"}>{job.period}</p>
                    </div>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </article>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="scroll-mt-28 px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-indigo-700 uppercase">05 — Skills & tools</p>
            <h2 className="mt-3 mb-8 text-4xl font-semibold tracking-tight md:text-5xl">
              <AnimatedGradientText colorFrom="#312e81" colorTo="#0891b2" className="font-semibold">
                The stack
              </AnimatedGradientText>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group) => (
                <MagicCard key={group.title} className="rounded-3xl p-6" gradientColor="#e0e7ff" gradientFrom="#6366f1" gradientTo="#22d3ee" gradientOpacity={0.45}>
                  <h3 className="mb-3 text-xs font-semibold tracking-[0.16em] text-indigo-700">{group.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                        {item}
                      </li>
                    ))}
                  </ul>
                </MagicCard>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="scroll-mt-28 px-5 pb-8 sm:px-8">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
            {education.map((entry) => (
              <article key={entry.k} className="rounded-3xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-indigo-700">{entry.k}</p>
                <h3 className="mt-2 text-xl font-semibold">{entry.v}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{entry.d}</p>
              </article>
            ))}
          </div>
        </section>

        <GlassmorphismCTABlock
          eyebrow="07 — Contact"
          title={contactLead}
          description={contactBody}
          primary={{ label: contact.email, href: "mailto:" + contact.email }}
          secondary={{ label: "LinkedIn", href: contact.linkedin, external: true }}
        />
      </main>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 pb-10 text-sm text-slate-500 sm:px-8">
        <span>{footerLine}</span>
        <a href="/drafts" className="text-indigo-700">
          Compare drafts
        </a>
      </footer>
    </div>
  )
}
