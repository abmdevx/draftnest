import { useCallback, useEffect, useState } from "react"

import { getDocument } from "@/services/documentService"
import type { DocumentRow } from "@/types/document"

interface LoadState {
  id: string | undefined
  document: DocumentRow | null
  notFound: boolean
  error: string | null
}

interface UseDocumentResult {
  document: DocumentRow | null
  isLoading: boolean
  notFound: boolean
  error: string | null
  patchDocument: (patch: Partial<DocumentRow>) => void
}

const EMPTY_STATE: LoadState = {
  id: undefined,
  document: null,
  notFound: false,
  error: null,
}

/** Loads a single document by id from Supabase. */
export function useDocument(id: string | undefined): UseDocumentResult {
  const [state, setState] = useState<LoadState>(EMPTY_STATE)

  useEffect(() => {
    if (!id) return
    let cancelled = false

    async function load() {
      try {
        const doc = await getDocument(id!)
        if (cancelled) return
        setState({ id, document: doc, notFound: !doc, error: null })
      } catch (err) {
        if (!cancelled) {
          setState({
            id,
            document: null,
            notFound: false,
            error: err instanceof Error ? err.message : "Failed to load document",
          })
        }
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [id])

  const patchDocument = useCallback((patch: Partial<DocumentRow>) => {
    setState((current) => {
      if (!current.document) return current
      return { ...current, document: { ...current.document, ...patch } }
    })
  }, [])

  const isLoading = id !== undefined && state.id !== id

  return {
    document: state.document,
    isLoading,
    notFound: state.notFound,
    error: state.error,
    patchDocument,
  }
}