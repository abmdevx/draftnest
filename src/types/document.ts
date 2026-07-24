import type { JSONContent } from "@tiptap/react"

/**
 * Row shape of the `documents` table in Supabase.
 * `content` is stored as Tiptap's native JSON representation (not HTML),
 * so it round-trips through the editor without any parsing/serialization loss.
 */
export interface DocumentRow {
  id: string
  title: string
  content: JSONContent
  created_at: string
  updated_at: string
}

/** Lightweight shape used for the document list — no `content` payload. */
export type DocumentSummary = Omit<DocumentRow, "content">

/**
 * An empty Tiptap document: a single, empty paragraph.
 * This is the canonical "blank document" shape for @tiptap/react.
 */
export const EMPTY_DOCUMENT_CONTENT: JSONContent = {
  type: "doc",
  content: [{ type: "paragraph" }],
}

export type SaveStatus = "idle" | "saving" | "saved" | "error" | "offline"