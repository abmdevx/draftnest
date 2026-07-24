import { useRef, useState } from "react"
import { Link } from "react-router-dom"

import { SaveStatusIndicator } from "@/components/layout/SaveStatusIndicator"
import type { SaveStatus } from "@/types/document"

interface HeaderProps {
  title: string
  onTitleChange: (title: string) => void
  saveStatus: SaveStatus
  onSave: () => void
  hasUnsavedChanges: boolean
  isOnline: boolean
}

/**
 * Top bar: back-to-list link, an editable document title, save status, and
 * a manual Save button. Title edits are committed on blur/Enter.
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
    const trimmed = draft.trim() || "Untitled document"
    setDraft(trimmed)
    if (trimmed !== title) onTitleChange(trimmed)
  }

  return (
    <>
      {!isOnline && (
        <div className="offline-banner" role="status" aria-live="polite">
          You're offline — reconnect to save your changes.
        </div>
      )}
      <header className="topbar">
        <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
          <Link to="/" aria-label="Back to documents" className="btn-icon" style={{ textDecoration: "none" }}>
            ← Back
          </Link>
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") inputRef.current?.blur()
            }}
            className="title-input"
            aria-label="Document title"
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <SaveStatusIndicator status={saveStatus} />
          <button
            type="button"
            className="btn"
            onClick={onSave}
            disabled={!isOnline || !hasUnsavedChanges || saveStatus === "saving"}
          >
            {saveStatus === "saving" ? "Saving…" : "Save"}
          </button>
        </div>
      </header>
    </>
  )
}