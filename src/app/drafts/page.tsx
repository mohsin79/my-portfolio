import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Drafts — Mohsin Kamran",
  description: "Compare three redesigns of Mohsin Kamran’s portfolio. The live homepage is unchanged.",
}

const drafts = [
  {
    href: "/drafts/1",
    index: "01",
    name: "Phosphor",
    line: "Dark, bold developer portfolio with an aurora background, decrypted headlines, and spotlight project cards.",
  },
  {
    href: "/drafts/2",
    index: "02",
    name: "Folio",
    line: "Clean editorial layout on warm paper, large serif type, and quiet fade-in motion.",
  },
  {
    href: "/drafts/3",
    index: "03",
    name: "Atelier",
    line: "Modern SaaS landing with a glassy navbar, gradient hero, and a bento grid of work.",
  },
]

export default function DraftsIndex() {
  return (
    <main className="min-h-screen bg-[#f7f4ee] px-5 py-16 text-[#1c1915] sm:px-8 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-medium tracking-[0.18em] text-[#8d3422] uppercase">Portfolio drafts</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">Three ways to read the same work.</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5c564c] sm:text-lg">
          Same name, projects, and experience as the live site. The homepage at <a className="underline" href="/">/</a> is unchanged.
        </p>
        <ol className="mt-12 space-y-4">
          {drafts.map((draft) => (
            <li key={draft.href}>
              <a
                href={draft.href}
                className="group flex flex-col gap-2 rounded-3xl border border-[#e4dccf] bg-white/80 p-6 transition hover:-translate-y-0.5 hover:border-[#1c1915] sm:flex-row sm:items-baseline sm:gap-8 sm:p-8"
              >
                <span className="text-sm tracking-[0.16em] text-[#8d3422]">{draft.index}</span>
                <span className="min-w-0">
                  <span className="block text-2xl font-semibold tracking-tight group-hover:underline sm:text-3xl">{draft.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#5c564c] sm:text-base">{draft.line}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </main>
  )
}
