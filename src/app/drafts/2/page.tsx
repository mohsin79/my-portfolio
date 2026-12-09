import type { Metadata } from "next"
import { Fraunces, Outfit } from "next/font/google"

import FolioDraft from "@/components/drafts/FolioDraft"
import "./folio.css"

const serif = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-folio-serif" })
const sans = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-folio-sans" })

export const metadata: Metadata = {
  title: "Folio — Mohsin Kamran",
  description: "Editorial draft of Mohsin Kamran’s portfolio.",
}

export default function DraftTwoPage() {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <FolioDraft />
    </div>
  )
}
