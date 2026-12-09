/**
 * Glassmorphism Hero — UI TripleD by Moumen Soliman
 * Listed on 21st.dev: https://21st.dev/@moumensoliman/library/ui-tripled
 * Installed from https://ui.tripled.work/r/glassmorphism-hero-block-shadcnui.json
 * Adapted: slots for real portfolio copy, a portrait, and actions. The orb field,
 * glass badge, and centered stack are the original block.
 */
"use client"

import type { ReactNode } from "react"
import { Sparkles } from "lucide-react"

import { DotPattern } from "@/components/magicui/dot-pattern"

type Action = { label: string; href: string }

export function GlassmorphismHeroBlock({
  badge,
  title,
  description,
  primary,
  secondary,
  media,
  children,
}: {
  badge: ReactNode
  title: ReactNode
  description: string
  primary: Action
  secondary: Action
  media?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-20 pt-28 sm:px-8">
      <DotPattern
        className="text-indigo-300/70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
        width={22}
        height={22}
        cr={1.1}
        glow
      />
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-[520px] w-[520px] rounded-full bg-indigo-300/30 blur-3xl motion-safe:animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 h-[480px] w-[480px] rounded-full bg-cyan-200/40 blur-3xl motion-safe:animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center space-y-8 text-center">
        {media ? <div className="relative">{media}</div> : null}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/65 px-4 py-1.5 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-xl">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{badge}</span>
        </div>
        <h1 className="text-balance text-5xl font-semibold leading-[0.95] tracking-tight text-slate-950 sm:text-6xl md:text-7xl">
          {title}
        </h1>
        <p className="mx-auto max-w-2xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
        <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
          <a
            href={primary.href}
            className="inline-flex h-12 items-center justify-center rounded-full bg-slate-950 px-7 text-base font-medium text-white no-underline transition hover:bg-slate-800"
          >
            {primary.label}
          </a>
          <a
            href={secondary.href}
            className="inline-flex h-12 items-center justify-center rounded-full border border-slate-300 bg-white/70 px-7 text-base font-medium text-slate-900 no-underline backdrop-blur hover:bg-white"
          >
            {secondary.label}
          </a>
        </div>
        {children}
      </div>
    </section>
  )
}
