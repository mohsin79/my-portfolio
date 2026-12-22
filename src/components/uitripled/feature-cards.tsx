/**
 * Feature Cards — UI TripleD by Moumen Soliman
 * Listed on 21st.dev: https://21st.dev/@moumensoliman/library/ui-tripled
 * Installed from https://ui.tripled.work/r/feature-cards-block-shadcnui.json
 * Adapted: the glass cards take the portfolio's real AI showcase instead of the demo feature copy.
 */
"use client"

import type { LucideIcon } from "lucide-react"

export type FeatureItem = {
  title: string
  description: string
  icon: LucideIcon
}

export function FeatureCardsBlock({
  eyebrow,
  title,
  intro,
  features,
}: {
  eyebrow: string
  title: string
  intro: string
  features: FeatureItem[]
}) {
  return (
    <section id="ai" className="scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl space-y-4">
          <p className="text-xs font-semibold tracking-[0.18em] text-indigo-700 uppercase">{eyebrow}</p>
          <h2 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">{title}</h2>
          <p className="text-pretty text-base leading-relaxed text-slate-600 md:text-lg">{intro}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-3xl border border-white/70 bg-white/70 p-7 shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 transition group-hover:scale-105">
                <feature.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-xl font-semibold tracking-tight text-slate-950">{feature.title}</h3>
              <p className="text-[15px] leading-relaxed text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
