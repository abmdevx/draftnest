import { useCallback, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import type { JSONContent } from "@tiptap/react"

import { Header } from "@/components/layout/Header"
import { TopBar } from "@/components/layout/TopBar"
import { TiptapEditor } from "@/components/editor/TiptapEditor"
import { buttonClasses } from "@/components/ui/button-styles"
import { Skeleton } from "@/components/ui/Skeleton"
import { StatePanel } from "@/components/ui/StatePanel"
import { useDocument } from "@/hooks/useDocument"
import { useDocumentTitle } from "@/hooks/useDocumentTitle"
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

  useDocumentTitle(document?.title)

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

  // Cmd/Ctrl+S saves — same guards as the Save button.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "s") return
      e.preventDefault()
      if (isOnline && hasUnsavedChanges && status !== "saving") void save()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOnline, hasUnsavedChanges, status, save])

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
    return (
      <div className="min-h-screen">
        <TopBar>
          <div className="flex items-center gap-3">
            <Skeleton className="size-[34px]" />
            <Skeleton className="h-5 w-44" />
          </div>
        </TopBar>
        <main
          className="mx-auto w-full max-w-[976px] px-4 pt-5 pb-24 sm:px-8"
          aria-busy="true"
          aria-label="Loading document"
        >
          <div className="mx-auto mt-[72px] flex max-w-[720px] flex-col gap-3.5">
            <Skeleton className="h-[38px] w-[55%]" />
            <Skeleton className="h-3.5" />
            <Skeleton className="h-3.5 w-[92%]" />
            <Skeleton className="h-3.5 w-[78%]" />
            <Skeleton className="h-3.5 w-[86%]" />
          </div>
        </main>
      </div>
    )
  }

  if (notFound) {
    return (
      <StatePanel
        title="Document not found"
        actions={
          <Link to="/" className={buttonClasses("secondary")}>
            Back to your documents
          </Link>
        }
      >
        This document doesn't exist anymore.
      </StatePanel>
    )
  }

  if (error || !document) {
    return (
      <StatePanel
        tone="error"
        title="Something went wrong"
        actions={
          <Link to="/" className={buttonClasses("secondary")}>
            Back to your documents
          </Link>
        }
      >
        {error ?? "Something went wrong while loading your document."}
      </StatePanel>
    )
  }

  return (
    <div className="min-h-screen">
      <Header
        title={document.title}
        onTitleChange={handleTitleChange}
        saveStatus={status}
        onSave={save}
        hasUnsavedChanges={hasUnsavedChanges}
        isOnline={isOnline}
      />
      <main className="mx-auto w-full max-w-[976px] px-4 pt-5 pb-24 sm:px-8">
        <TiptapEditor content={document.content} onChange={trackChange} />
      </main>
    </div>
  )
}
