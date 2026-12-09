/**
 * Animated Navbar — UI TripleD by Moumen Soliman
 * Listed on 21st.dev: https://21st.dev/@moumensoliman/library/ui-tripled
 * Installed from https://ui.tripled.work/r/animated-navbar-shadcnui.json
 * Adapted: real section links instead of the demo labels, and motion/react
 * so the page does not pull a second animation package. The spring indicator is the original component.
 */
"use client"

import { motion, useReducedMotion } from "motion/react"
import { useState } from "react"

export type AnimatedNavItem = { label: string; href: string }

export function AnimatedNavbar({
  items,
  className = "",
}: {
  items: AnimatedNavItem[]
  className?: string
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const reduce = useReducedMotion()

  return (
    <nav className={className} aria-label="Page sections">
      <ul className="flex flex-wrap gap-1">
        {items.map((item, index) => (
          <li key={item.href} className="relative">
            <a
              href={item.href}
              onClick={() => setActiveIndex(index)}
              className="relative z-10 block rounded-lg px-3 py-2 text-sm font-medium"
              style={{ color: activeIndex === index ? "#ffffff" : "var(--foreground, #0c1222)" }}
            >
              {item.label}
            </a>
            {activeIndex === index ? (
              <motion.div
                layoutId="navbar-indicator"
                className="absolute inset-0 rounded-lg bg-accent"
                transition={
                  reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 30 }
                }
              />
            ) : null}
          </li>
        ))}
      </ul>
    </nav>
  )
}
