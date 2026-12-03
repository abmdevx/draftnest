import { useRef, useState } from "react"
import { Link } from "react-router-dom"

import { LogoMark } from "@/components/brand/Logo"
import { SaveStatusIndicator } from "@/components/layout/SaveStatusIndicator"
import { TopBar } from "@/components/layout/TopBar"
import { Button } from "@/components/ui/Button"
import { ICON_BUTTON } from "@/components/ui/button-styles"
import { Icon } from "@/components/ui/Icon"
import { Spinner } from "@/components/ui/Spinner"
import { APP_NAME, DEFAULT_DOCUMENT_TITLE } from "@/lib/brand"
import type { SaveStatus } from "@/types/document"

interface HeaderProps {
  title: string
  onTitleChange: (title: string) => void
  saveStatus: SaveStatus
  onSave: () => void
  hasUnsavedChanges: boolean
  isOnline: boolean
}

const IS_APPLE = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent)

/**
 * Editor top bar: back-to-dashboard link, an editable document title, save
 * status, and a manual Save button. Title edits are committed on blur/Enter.
 * Shows an offline banner and disables Save whenever the browser is offline.
 */
export function Header({
  title,
  onTitleChange,
  saveStatus,
  onSave,
  hasUnsavedChanges,
  isOnline,
}: HeaderProps) {
  const [draft, setDraft] = useState(title)
  const [syncedTitle, setSyncedTitle] = useState(title)
  const inputRef = useRef<HTMLInputElement>(null)

  if (title !== syncedTitle) {
    setSyncedTitle(title)
    setDraft(title)
  }

  const commit = () => {
    const trimmed = draft.trim() || DEFAULT_DOCUMENT_TITLE
    setDraft(trimmed)
    if (trimmed !== title) onTitleChange(trimmed)
  }

  return (
    <>
      {!isOnline && (
        <div
          className="flex items-center justify-center gap-2 border-b border-warn/25 bg-warn/12 px-4 py-2 text-center text-[13px] font-medium text-warn sm:px-8"
          role="status"
          aria-live="polite"
        >
          <Icon name="offline" size={15} />
          You're offline — reconnect to save your changes.
        </div>
      )}
      <TopBar>
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Link to="/" className={ICON_BUTTON} aria-label="Back to documents" title="All documents">
            <Icon name="back" />
          </Link>
          <Link
            to="/"
            className="hidden rounded-md no-underline min-[440px]:inline-flex"
            aria-label={`${APP_NAME} home`}
          >
            <LogoMark size={26} />
          </Link>
          <span className="hidden h-[22px] w-px flex-none bg-line-strong sm:block" />
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") inputRef.current?.blur()
            }}
            className="h-9 w-full max-w-[460px] min-w-0 truncate rounded-md border border-transparent bg-transparent px-2.5 text-[15px] font-semibold tracking-[-0.01em] transition outline-none hover:bg-surface-2 focus:border-accent/30 focus:bg-surface-1 focus:ring-3 focus:ring-accent/12"
            aria-label="Document title"
          />
        </div>
        <div className="flex items-center gap-3">
          <SaveStatusIndicator
            status={saveStatus}
            hasUnsavedChanges={hasUnsavedChanges}
            isOnline={isOnline}
          />
          <Button
            variant="primary"
            onClick={onSave}
            disabled={!isOnline || !hasUnsavedChanges || saveStatus === "saving"}
            aria-label="Save document"
          >
            {saveStatus === "saving" ? (
              <>
                <Spinner /> Saving…
              </>
            ) : (
              <>
                <Icon name="check" size={16} /> Save
                <span
                  className="hidden rounded-[5px] border border-current px-1.5 py-0.5 text-[11px] leading-tight font-semibold opacity-60 sm:inline-block"
                  aria-hidden="true"
                >
                  {IS_APPLE ? "⌘S" : "Ctrl S"}
                </span>
              </>
            )}
          </Button>
        </div>
      </TopBar>
    </>
  )
}
