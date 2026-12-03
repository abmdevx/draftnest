import type { CSSProperties } from "react"

interface SkeletonProps {
  className?: string
  style?: CSSProperties
}

/** Shimmering loading placeholder. Size it with className / style. */
export function Skeleton({ className = "", style }: SkeletonProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-sm bg-surface-2 after:absolute after:inset-0 after:animate-shimmer after:bg-linear-to-r after:from-transparent after:via-white/5 after:to-transparent after:content-[''] ${className}`}
      style={style}
    />
  )
}
