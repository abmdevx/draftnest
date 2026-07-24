import { useCallback, useEffect, useState } from "react"

import { listDocuments } from "@/services/documentService"
import type { DocumentSummary } from "@/types/document"

interface UseDocumentListResult {
  documents: DocumentSummary[]
  isLoading: boolean
  error: string | null
  refresh: () => Promise<void>
  /** Remove a document from local state immediately (optimistic delete). */
  removeLocal: (id: string) => void
}

/** Loads the full list of documents, most recently updated first. */
export function useDocumentList(): UseDocumentListResult {
  const [documents, setDocuments] = useState<DocumentSummary[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    try {
      const docs = await listDocuments()
      setDocuments(docs)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load documents")
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    // Fetching on mount and setting state once the request resolves is the
    // standard data-loading pattern; the setState calls happen after the
    // `await` inside `refresh`, not synchronously within this effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh()
  }, [refresh])

  const removeLocal = useCallback((id: string) => {
    setDocuments((current) => current.filter((doc) => doc.id !== id))
  }, [])

  return { documents, isLoading, error, refresh, removeLocal }
}
