import type { ReactNode } from "react"

import { LogoMark } from "@/components/brand/Logo"

interface StatePanelProps {
  title: string
  children?: ReactNode
  actions?: ReactNode
  tone?: "neutral" | "error"
}

/** Full-screen message panel (not found, load failure, …). */
export function StatePanel({ title, children, actions, tone = "neutral" }: StatePanelProps) {
  return (
    <div className="grid min-h-screen place-items-center p-6">
      <div className="flex max-w-[420px] flex-col items-center gap-3 text-center">
        <LogoMark size={36} />
        <h1 className="mt-2 font-display text-[26px] leading-tight font-semibold tracking-[-0.02em]">
          {title}
        </h1>
        {children && (
          <p className={tone === "error" ? "text-danger" : "text-ink-2"}>{children}</p>
        )}
        {actions && <div className="mt-2 flex flex-wrap justify-center gap-2.5">{actions}</div>}
      </div>
    </div>
  )
}
