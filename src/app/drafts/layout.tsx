import type { Metadata } from "next"
import "./drafts.css"

export const metadata: Metadata = {
  title: {
    default: "Drafts — Mohsin Kamran",
    template: "%s",
  },
  description: "Three redesign drafts of Mohsin Kamran’s portfolio. The live homepage is unchanged.",
}

export default function DraftsLayout({ children }: { children: React.ReactNode }) {
  return <div className="drafts-root">{children}</div>
}
