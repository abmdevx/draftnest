import type { ReactNode } from "react"

/** Sticky, blurred application bar shared by the dashboard and the editor. */
export function TopBar({ children }: { children: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 flex h-15 items-center justify-between gap-4 border-b border-line bg-bg/70 px-4 backdrop-blur-md backdrop-saturate-150 sm:px-8">
      {children}
    </header>
  )
}
