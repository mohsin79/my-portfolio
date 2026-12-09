/**
 * Glassmorphism CTA — UI TripleD by Moumen Soliman
 * Listed on 21st.dev: https://21st.dev/@moumensoliman/library/ui-tripled
 * Installed from https://ui.tripled.work/r/glassmorphism-cta-block-shadcnui.json
 * Adapted: real contact line and links. The glassy closing card is the original block.
 */
"use client"

type Action = { label: string; href: string; external?: boolean }

export function GlassmorphismCTABlock({
  eyebrow,
  title,
  description,
  primary,
  secondary,
}: {
  eyebrow: string
  title: string
  description: string
  primary: Action
  secondary: Action
}) {
  return (
    <section id="contact" className="scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/65 p-8 text-center shadow-xl shadow-indigo-950/5 backdrop-blur-xl sm:p-16">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-100/50 to-transparent" />
          <div className="pointer-events-none absolute left-1/4 top-0 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />
          <div className="relative z-10 space-y-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-indigo-700 uppercase">{eyebrow}</p>
            <h2 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-6xl">
              {title}
            </h2>
            <p className="mx-auto max-w-xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
              {description}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <a
                href={primary.href}
                className="inline-flex h-12 max-w-full items-center justify-center rounded-full bg-slate-950 px-6 text-sm font-medium break-all text-white no-underline sm:text-base"
              >
                {primary.label}
              </a>
              <a
                href={secondary.href}
                target={secondary.external ? "_blank" : undefined}
                rel={secondary.external ? "noopener noreferrer" : undefined}
                className="inline-flex h-12 items-center justify-center rounded-full border border-slate-300 bg-white/80 px-6 text-base font-medium text-slate-900 no-underline"
              >
                {secondary.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
