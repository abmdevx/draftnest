// src/utils/offlineDraft.ts
import type { JSONContent } from "@tiptap/react"

const KEY_PREFIX = "doc-draft:"

interface Draft {
  content: JSONContent
  dirty: boolean
}

export function saveDraft(id: string, content: JSONContent) {
  localStorage.setItem(KEY_PREFIX + id, JSON.stringify({ content, dirty: true } satisfies Draft))
}

export function markSynced(id: string, content: JSONContent) {
  localStorage.setItem(KEY_PREFIX + id, JSON.stringify({ content, dirty: false } satisfies Draft))
}

export function getDraft(id: string): Draft | null {
  const raw = localStorage.getItem(KEY_PREFIX + id)
  return raw ? (JSON.parse(raw) as Draft) : null
}

/** True when a local draft exists that hasn't been synced to Supabase yet. */
export function hasDirtyDraft(id: string): boolean {
  try {
    return getDraft(id)?.dirty === true
  } catch {
    return false // unreadable / corrupt draft — treat as none
  }
}

export class OfflineSaveError extends Error {
  constructor() {
    super("Offline — saved locally, will sync once back online")
    this.name = "OfflineSaveError"
  }
}