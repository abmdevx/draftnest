import { useCallback, useState } from "react"
import { useNavigate } from "react-router-dom"

import { DocumentCard } from "@/components/documents/DocumentCard"
import { useDocumentList } from "@/hooks/useDocumentList"
import {
  createDocument,
  deleteDocument,
  updateDocumentTitle,
} from "@/services/documentService"

export function DocumentListPage() {
  const { documents, isLoading, error, refresh, removeLocal } = useDocumentList()
  const [isCreating, setIsCreating] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleCreate = useCallback(async () => {
    setIsCreating(true)
    setActionError(null)
    try {
      const doc = await createDocument()
      navigate(`/documents/${doc.id}`)
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Failed to create document")
      setIsCreating(false)
    }
  }, [navigate])

  const handleRename = useCallback(
    async (id: string, title: string) => {
      setActionError(null)
      try {
        await updateDocumentTitle(id, title)
        await refresh()
      } catch (err) {
        setActionError(err instanceof Error ? err.message : "Failed to rename document")
        await refresh() // revert any stale local title
      }
    },
    [refresh]
  )

  const handleDelete = useCallback(
    async (id: string) => {
      setActionError(null)
      removeLocal(id) // optimistic
      try {
        await deleteDocument(id)
      } catch (err) {
        setActionError(err instanceof Error ? err.message : "Failed to delete document")
        await refresh() // revert on failure — brings the row back
      }
    },
    [removeLocal, refresh]
  )

  return (
    <div className="page">
      <header className="topbar">
        <h1 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>My documents</h1>
        <button type="button" className="btn" onClick={handleCreate} disabled={isCreating}>
          {isCreating ? "Creating…" : "+ New document"}
        </button>
      </header>

      <main className="container">
        {actionError && (
          <div className="alert-error">
            <p style={{ flex: 1, margin: 0 }}>{actionError}</p>
            <button type="button" onClick={() => setActionError(null)} aria-label="Dismiss">
              ×
            </button>
          </div>
        )}

        {isLoading && <p className="status-text">Loading documents…</p>}

        {error && <p className="status-text error">{error}</p>}

        {!isLoading && !error && documents.length === 0 && (
          <div className="empty-state">
            <p style={{ margin: 0 }}>You don't have any documents yet.</p>
            <button type="button" className="btn" onClick={handleCreate} disabled={isCreating}>
              Create your first document
            </button>
          </div>
        )}

        {documents.length > 0 && (
          <div className="doc-grid">
            {documents.map((doc) => (
              <DocumentCard
                key={doc.id}
                document={doc}
                onRename={handleRename}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
