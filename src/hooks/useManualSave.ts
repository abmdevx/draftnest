import { useCallback, useRef, useState } from "react"
import type { JSONContent } from "@tiptap/react"

import { OfflineSaveError } from "@/utils/offlineDraft"
import type { SaveStatus } from "@/types/document"

interface UseManualSaveOptions {
  onSave: (content: JSONContent) => Promise<void>
}

interface UseManualSaveResult {
  status: SaveStatus
  /** Wire this to TiptapEditor's onChange — just tracks the latest content, never saves. */
  trackChange: (content: JSONContent) => void
  /** Wire this to your Save button's onClick. */
  save: () => Promise<void>
  hasUnsavedChanges: boolean
  markAsSaved: (content: JSONContent) => void
  markAsSynced: (content: JSONContent) => void
}

export function useManualSave({ onSave }: UseManualSaveOptions): UseManualSaveResult {
  const [status, setStatus] = useState<SaveStatus>("idle")
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const lastSavedContentRef = useRef<string | null>(null)
  const pendingContentRef = useRef<JSONContent | null>(null)

  const trackChange = useCallback((content: JSONContent) => {
    pendingContentRef.current = content
    setHasUnsavedChanges(JSON.stringify(content) !== lastSavedContentRef.current)
  }, [])

  const save = useCallback(async () => {
    const content = pendingContentRef.current
    if (content === null) return

    const serialized = JSON.stringify(content)
    if (serialized === lastSavedContentRef.current) return // nothing changed, no-op

    setStatus("saving")
    try {
      await onSave(content)
      lastSavedContentRef.current = serialized
      setHasUnsavedChanges(false)
      setStatus("saved")
    } catch (err) {
      if (err instanceof OfflineSaveError) {
        lastSavedContentRef.current = serialized
        setHasUnsavedChanges(false)
        setStatus("offline")
      } else {
        console.error(err)
        setStatus("error")
      }
    }
  }, [onSave])

  const markAsSaved = useCallback((content: JSONContent) => {
    lastSavedContentRef.current = JSON.stringify(content)
    setHasUnsavedChanges(false)
  }, [])

  const markAsSynced = useCallback((content: JSONContent) => {
    lastSavedContentRef.current = JSON.stringify(content)
    setHasUnsavedChanges(false)
    setStatus("saved")
  }, [])

  return { status, trackChange, save, hasUnsavedChanges, markAsSaved, markAsSynced }
}