import type { Metadata } from "next"
import { JetBrains_Mono, Syne } from "next/font/google"

import PhosphorDraft from "@/components/drafts/PhosphorDraft"
import "./phosphor.css"

const sans = Syne({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-phosphor-sans" })
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-phosphor-mono" })

export const metadata: Metadata = {
  title: "Phosphor — Mohsin Kamran",
  description: "Dark developer-style draft of Mohsin Kamran’s portfolio.",
}

export default function DraftOnePage() {
  return (
    <div className={`${sans.variable} ${mono.variable}`}>
      <PhosphorDraft />
    </div>
  )
}
