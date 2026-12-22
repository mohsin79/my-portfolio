import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"

import AtelierDraft from "@/components/drafts/AtelierDraft"

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })

export const metadata: Metadata = {
  title: "Atelier — Mohsin Kamran",
  description: "SaaS-style landing draft of Mohsin Kamran’s portfolio.",
}

export default function DraftThreePage() {
  return (
    <div className={sans.className}>
      <AtelierDraft />
    </div>
  )
}
