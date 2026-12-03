import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

import { Badge } from "@/components/ui/Badge"
import { ICON_BUTTON } from "@/components/ui/button-styles"
import { ConfirmDialog } from "@/components/ui/ConfirmDialog"
import { Icon } from "@/components/ui/Icon"
import { formatRelativeTime } from "@/utils/formatRelativeTime"
import { hasDirtyDraft } from "@/utils/offlineDraft"
import type { DocumentSummary } from "@/types/document"

interface DocumentCardProps {
  document: DocumentSummary
  /** Stagger index used for the entrance animation. */
  index?: number
  onRename: (id: string, title: string) => void
  onDelete: (id: string) => void
}

/** Deterministic pseudo-random line widths so each card's preview is stable. */
function previewWidths(id: string): number[] {
  let seed = 0
  for (let i = 0; i < id.length; i++) seed = (seed * 31 + id.charCodeAt(i)) >>> 0
  return Array.from({ length: 5 }, () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return 42 + (seed % 55)
  })
}

/**
 * A single document tile. Click anywhere on the card to open it; the "…" menu
 * offers Open / Rename / Delete. Delete asks for confirmation first.
 */
export function DocumentCard({ document, index = 0, onRename, onDelete }: DocumentCardProps) {
  const navigate = useNavigate()
  const [isRenaming, setIsRenaming] = useState(false)
  const [draftTitle, setDraftTitle] = useState(document.title)
  const [menuOpen, setMenuOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [unsynced] = useState(() => hasDirtyDraft(document.id))
  const inputRef = useRef<HTMLInputElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const onPointerDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("pointerdown", onPointerDown)
    window.addEventListener("keydown", onKeyDown)
    return () => {
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [menuOpen])

  const open = () => navigate(`/documents/${document.id}`)

  const startRenaming = () => {
    setMenuOpen(false)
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

  const widths = previewWidths(document.id)

  const MENU_ITEM =
    "flex w-full items-center gap-2.5 rounded-sm px-2.5 py-2 text-left text-[13.5px] hover:bg-surface-4 focus-visible:bg-surface-4"

  return (
    <>
      <article
        className={`group relative flex min-w-0 animate-rise flex-col rounded-lg border bg-surface-1 transition duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface-2 hover:shadow-pop focus-within:-translate-y-0.5 focus-within:border-line-strong focus-within:bg-surface-2 focus-within:shadow-pop ${
          menuOpen
            ? "z-10 -translate-y-0.5 border-line-strong bg-surface-2 shadow-pop"
            : "border-line"
        }`}
        style={{ animationDelay: `${Math.min(index, 12) * 30}ms` }}
      >
        {!isRenaming && (
          <button
            type="button"
            className="absolute inset-0 z-[1] rounded-[inherit] border-0 bg-transparent"
            onClick={open}
            aria-label={`Open ${document.title}`}
          />
        )}

        <div
          className="relative mx-2 mt-2 flex h-28 flex-col gap-2 overflow-hidden rounded-[10px] border border-line bg-linear-to-b from-surface-2 to-surface-1 px-[18px] py-4 transition-colors group-hover:border-accent/30 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-10 after:bg-linear-to-b after:from-transparent after:to-surface-1 after:opacity-80 after:content-['']"
          aria-hidden="true"
        >
          <span
            className="block h-2 rounded-[3px] bg-accent/30"
            style={{ width: `${Math.min(widths[0], 70)}%` }}
          />
          {widths.slice(1).map((w, i) => (
            <span
              key={i}
              className="block h-[5px] rounded-[3px] bg-surface-4"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>

        <div className="relative flex min-w-0 flex-col gap-1 px-4 pt-3.5 pb-4">
          <div className="flex min-w-0 items-start gap-2 pr-9">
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
                className="relative z-[3] -mt-1 -mb-[3px] -ml-2 h-[30px] w-full rounded-sm border border-accent/30 bg-bg px-2 text-[15px] font-semibold tracking-[-0.01em] ring-3 ring-accent/12 outline-none"
                aria-label="Document title"
              />
            ) : (
              <h3
                className="m-0 truncate text-[15px] leading-snug font-semibold tracking-[-0.01em]"
                title={document.title}
              >
                {document.title}
              </h3>
            )}
          </div>

          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12.5px] text-ink-3">
            <span>Updated {formatRelativeTime(document.updated_at)}</span>
            {unsynced && <Badge>Unsynced draft</Badge>}
          </p>

          <div className="absolute top-2 right-2.5 z-[4]" ref={menuRef}>
            <button
              type="button"
              className={ICON_BUTTON}
              aria-label={`Actions for ${document.title}`}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <Icon name="more" />
            </button>
            {menuOpen && (
              <div
                className="absolute top-[calc(100%+6px)] right-0 z-10 min-w-[164px] animate-pop rounded-md border border-line-strong bg-surface-3 p-[5px] shadow-lg"
                role="menu"
              >
                <button type="button" role="menuitem" className={MENU_ITEM} onClick={open}>
                  <Icon name="open" size={16} /> Open
                </button>
                <button type="button" role="menuitem" className={MENU_ITEM} onClick={startRenaming}>
                  <Icon name="rename" size={16} /> Rename
                </button>
                <div className="mx-0.5 my-1 h-px bg-line" />
                <button
                  type="button"
                  role="menuitem"
                  className={`${MENU_ITEM} text-danger hover:bg-danger/12`}
                  onClick={() => {
                    setMenuOpen(false)
                    setConfirmOpen(true)
                  }}
                >
                  <Icon name="trash" size={16} /> Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </article>

      {confirmOpen && (
        <ConfirmDialog
          title="Delete this document?"
          description={`"${document.title}" will be permanently deleted. This can't be undone.`}
          confirmLabel="Delete"
          onCancel={() => setConfirmOpen(false)}
          onConfirm={() => {
            setConfirmOpen(false)
            onDelete(document.id)
          }}
        />
      )}
    </>
  )
}
