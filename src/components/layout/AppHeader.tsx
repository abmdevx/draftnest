import type { ReactNode } from "react"
import { Link } from "react-router-dom"

import { Logo } from "@/components/brand/Logo"
import { TopBar } from "@/components/layout/TopBar"
import { APP_NAME } from "@/lib/brand"

interface AppHeaderProps {
  /** Right-aligned actions (e.g. the "New document" button). */
  children?: ReactNode
}

/** Top bar for the dashboard: brand lockup on the left, actions on the right. */
export function AppHeader({ children }: AppHeaderProps) {
  return (
    <TopBar>
      <Link
        to="/"
        className="inline-flex rounded-md no-underline"
        aria-label={`${APP_NAME} — all documents`}
      >
        <Logo />
      </Link>
      <div className="flex min-w-0 items-center gap-3">{children}</div>
    </TopBar>
  )
}
