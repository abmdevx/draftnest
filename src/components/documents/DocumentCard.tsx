import { useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

import { formatRelativeTime } from "@/utils/formatRelativeTime"
import type { DocumentSummary } from "@/types/document"

interface DocumentCardProps {
  document: DocumentSummary
  onRename: (id: string, title: string) => void
  onDelete: (id: string) => void
}

/**
 * A single document tile in the list view. Click the card to open it.
 * "Rename" turns the title into an editable input; "Delete" asks for
 * confirmation with the browser's built-in confirm() dialog.
 */
export function DocumentCard({ document, onRename, onDelete }: DocumentCardProps) {
  const navigate = useNavigate()
  const [isRenaming, setIsRenaming] = useState(false)
  const [draftTitle, setDraftTitle] = useState(document.title)
  const inputRef = useRef<HTMLInputElement>(null)

  const open = () => navigate(`/documents/${document.id}`)

  const startRenaming = () => {
    setDraftTitle(document.title)
    setIsRenaming(true)
    requestAnimationFrame(() => inputRef.current?.select())
  }

  const commitRename = () => {
    const trimmed = draftTitle.trim()
    setIsRenaming(false)
    if (trimmed && trimmed !== document.title) {
      onRename(document.id, trimmed)
    }
  }

  const handleDeleteClick = () => {
    if (window.confirm(`Delete "${document.title}"? This can't be undone.`)) {
      onDelete(document.id)
    }
  }

  return (
    <div className="doc-card">
      <div className="doc-card-header">
        {isRenaming ? (
          <input
            ref={inputRef}
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onBlur={commitRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") inputRef.current?.blur()
              if (e.key === "Escape") setIsRenaming(false)
            }}
            className="title-input"
            aria-label="Document title"
          />
        ) : (
          <button
            type="button"
            onClick={open}
            className="doc-card-title"
            style={{ background: "none", border: "none", padding: 0, textAlign: "left", cursor: "pointer" }}
          >
            {document.title}
          </button>
        )}
      </div>

      <p className="doc-card-meta">Updated {formatRelativeTime(document.updated_at)}</p>

      <div className="doc-card-actions">
        <button type="button" className="btn-icon" onClick={open}>
          Open
        </button>
        <button type="button" className="btn-icon" onClick={startRenaming}>
          Rename
        </button>
        <button type="button" className="btn-icon" onClick={handleDeleteClick}>
          Delete
        </button>
      </div>
    </div>
  )
}
