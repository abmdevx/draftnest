import { useCallback, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import type { JSONContent } from "@tiptap/react"

import { Header } from "@/components/layout/Header"
import { TiptapEditor } from "@/components/editor/TiptapEditor"
import { useDocument } from "@/hooks/useDocument"
import { useManualSave } from "@/hooks/useManualSave"
import { useOnlineStatus } from "@/hooks/useOnlineStatus"
import {
  updateDocumentContent,
  updateDocumentTitle,
} from "@/services/documentService"
import { saveDraft, markSynced, OfflineSaveError } from "@/utils/offlineDraft"
import { useOfflineSync } from "@/hooks/useOfflineSync"

export function DocumentPage() {
  const { id } = useParams<{ id: string }>()
  const { document, isLoading, notFound, error, patchDocument } = useDocument(id)
  const isOnline = useOnlineStatus()

  const handleSave = useCallback(
    async (content: JSONContent) => {
      if (!document) return
      saveDraft(document.id, content)

      if (!navigator.onLine) {
        throw new OfflineSaveError()
      }

      await updateDocumentContent(document.id, content)
      markSynced(document.id, content)
    },
    [document]
  )

  const { status, trackChange, save, hasUnsavedChanges, markAsSaved, markAsSynced } =
    useManualSave({ onSave: handleSave })

  useOfflineSync(document?.id, {
    onSynced: (content) => markAsSynced(content),
  })

  // Once the document arrives, mark its content as the saved baseline so we
  // don't immediately trigger a spurious "unsaved changes" state for content
  // we just loaded.
  useEffect(() => {
    if (document) markAsSaved(document.content)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [document?.id])

  // Warn before leaving with unsaved changes — there's no autosave to fall
  // back on anymore, so a silent navigate-away would lose edits.
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault()
        e.returnValue = ""
      }
    }
    window.addEventListener("beforeunload", handleBeforeUnload)
    return () => window.removeEventListener("beforeunload", handleBeforeUnload)
  }, [hasUnsavedChanges])

  const handleTitleChange = useCallback(
    async (title: string) => {
      if (!document) return
      patchDocument({ title })
      try {
        await updateDocumentTitle(document.id, title)
      } catch (err) {
        console.error(err)
      }
    },
    [document, patchDocument]
  )

  if (isLoading) {
    return <div className="center-screen status-text">Loading document…</div>
  }

  if (notFound) {
    return (
      <div className="center-screen">
        <p>This document doesn't exist anymore.</p>
        <Link to="/">Back to your documents</Link>
      </div>
    )
  }

  if (error || !document) {
    return (
      <div className="center-screen status-text error">
        {error ?? "Something went wrong while loading your document."}
      </div>
    )
  }

  return (
    <div className="page">
      <Header
        title={document.title}
        onTitleChange={handleTitleChange}
        saveStatus={status}
        onSave={save}
        hasUnsavedChanges={hasUnsavedChanges}
        isOnline={isOnline}
      />
      <main className="container">
        <TiptapEditor content={document.content} onChange={trackChange} />
      </main>
    </div>
  )
}