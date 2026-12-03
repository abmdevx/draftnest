import type { ReactNode } from "react"

/** Small warm status pill (offline, unsynced draft). */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-warn/12 px-2 py-0.5 text-[11.5px] leading-snug font-semibold text-warn before:size-[5px] before:rounded-full before:bg-current before:content-['']">
      {children}
    </span>
  )
}
