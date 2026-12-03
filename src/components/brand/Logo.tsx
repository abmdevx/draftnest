import { useId } from "react"

import { APP_NAME } from "@/lib/brand"

interface LogoMarkProps {
  size?: number
  className?: string
}

/**
 * The Draftnest mark: a "D" page with a smaller, solid "D" nested inside it —
 * an idea held safely in its nest. Mirrors /public/logo.svg and the favicon.
 */
export function LogoMark({ size = 28, className }: LogoMarkProps) {
  const gradientId = useId()

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      role="img"
      aria-label={APP_NAME}
    >
      <defs>
        <linearGradient id={gradientId} x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F7D9A2" />
          <stop offset="1" stopColor="#D9983D" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill={`url(#${gradientId})`} />
      <g transform="translate(-.7 0)">
        <path
          d="M10 8.5h5.2c4.7 0 8.3 3 8.3 7.5s-3.6 7.5-8.3 7.5H10z"
          stroke="#1B1308"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M14 12.7h1.9c2 0 3.3 1.4 3.3 3.3s-1.3 3.3-3.3 3.3H14z" fill="#1B1308" />
      </g>
    </svg>
  )
}

interface LogoProps {
  size?: number
  /** Hide the wordmark and show only the mark (e.g. on tight mobile headers). */
  markOnly?: boolean
}

/** Mark + wordmark lockup. */
export function Logo({ size = 28, markOnly = false }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 leading-none">
      <LogoMark size={size} />
      {!markOnly && (
        <span className="font-display text-lg font-semibold tracking-[-0.02em] text-ink [font-variation-settings:'opsz'_48] sm:text-xl">
          {APP_NAME}
        </span>
      )}
    </span>
  )
}
