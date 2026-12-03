import type { ReactNode } from "react"

const ICONS = {
  plus: <path d="M12 5v14M5 12h14" />,
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.2-4.2" />
    </>
  ),
  more: (
    <>
      <circle cx="5.5" cy="12" r="1.1" fill="currentColor" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" />
      <circle cx="18.5" cy="12" r="1.1" fill="currentColor" />
    </>
  ),
  open: <path d="M7 17 17 7M8 7h9v9" />,
  rename: <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z" />,
  trash: <path d="M4.5 7h15M10 11v6M14 11v6M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12M9 7V4h6v3" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  alert: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5M12 16.2v.1" />
    </>
  ),
  offline: (
    <>
      <path d="M2.5 9a15 15 0 0 1 4-2.4M21.5 9a15 15 0 0 0-8-3.9M5.5 13a10 10 0 0 1 3-1.9M18.5 13a10 10 0 0 0-3.5-2.3M9 16.6a5 5 0 0 1 6 0M12 20v.1M3 3l18 18" />
    </>
  ),
  file: <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4" />,
  bold: <path d="M7 5h5.5a3.5 3.5 0 0 1 0 7H7zM7 12h6.5a3.5 3.5 0 0 1 0 7H7z" />,
  italic: <path d="M10 5h8M6 19h8M14.5 5l-5 14" />,
  underline: <path d="M7 4v7a5 5 0 0 0 10 0V4M5 20h14" />,
  strike: <path d="M4.5 12h15M16.5 7.5C16 6 14.4 5 12.2 5 9.6 5 8 6.3 8 8.1c0 1.2.8 2.1 2.2 2.7M8 16.6c.6 1.5 2.1 2.4 4.1 2.4 2.7 0 4.2-1.3 4.2-3.1 0-.4-.1-.8-.3-1.2" />,
  highlight: <path d="m9 11 4 4M4.5 20l3.5-.8 10-10a2.1 2.1 0 0 0-3-3l-10 10zM13 20h7" />,
  bulletList: (
    <>
      <path d="M9.5 6H20M9.5 12H20M9.5 18H20" />
      <circle cx="4.8" cy="6" r="1" fill="currentColor" />
      <circle cx="4.8" cy="12" r="1" fill="currentColor" />
      <circle cx="4.8" cy="18" r="1" fill="currentColor" />
    </>
  ),
  orderedList: <path d="M10 6h10M10 12h10M10 18h10M4 5.2l1.4-.8V9M4 14.5a1.4 1.4 0 0 1 2.6.7c0 1-1.4 1.6-2.6 2.8h2.8M4 19.5h2.6l-1.3 1.3a1.2 1.2 0 1 1-1.3 1.5" />,
  alignLeft: <path d="M4 6h16M4 10h10M4 14h16M4 18h10" />,
  alignCenter: <path d="M4 6h16M7 10h10M4 14h16M7 18h10" />,
  alignRight: <path d="M4 6h16M10 10h10M4 14h16M10 18h10" />,
  alignJustify: <path d="M4 6h16M4 10h16M4 14h16M4 18h16" />,
  undo: <path d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />,
  redo: <path d="m15 14 5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13" />,
  quote: <path d="M5 18h3.2l1.8-3.6V8H5zM14 18h3.2l1.8-3.6V8h-5z" />,
  codeBlock: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof ICONS

interface IconProps {
  name: IconName
  size?: number
  className?: string
}

/** Small stroke icon set — decorative by default (the parent supplies the label). */
export function Icon({ name, size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {ICONS[name]}
    </svg>
  )
}
