import { useCallback, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"

import { LogoMark } from "@/components/brand/Logo"
import { DocumentCard } from "@/components/documents/DocumentCard"
import { AppHeader } from "@/components/layout/AppHeader"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Icon } from "@/components/ui/Icon"
import { Skeleton } from "@/components/ui/Skeleton"
import { Spinner } from "@/components/ui/Spinner"
import { useDocumentList } from "@/hooks/useDocumentList"
import { useDocumentTitle } from "@/hooks/useDocumentTitle"
import { useOnlineStatus } from "@/hooks/useOnlineStatus"
import {
  createDocument,
  deleteDocument,
  updateDocumentTitle,
} from "@/services/documentService"

const SKELETON_COUNT = 6

export function DocumentListPage() {
  const { documents, isLoading, error, refresh, removeLocal } = useDocumentList()
  const [isCreating, setIsCreating] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const isOnline = useOnlineStatus()
  const navigate = useNavigate()

  useDocumentTitle()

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

  const normalizedQuery = query.trim().toLowerCase()
  const visibleDocuments = useMemo(
    () =>
      normalizedQuery
        ? documents.filter((doc) => doc.title.toLowerCase().includes(normalizedQuery))
        : documents,
    [documents, normalizedQuery]
  )

  const hasDocuments = documents.length > 0
  const showEmpty = !isLoading && !error && !hasDocuments
  const showNoMatches = hasDocuments && visibleDocuments.length === 0

  return (
    <div className="min-h-screen">
      <AppHeader>
        {!isOnline && <Badge>Offline</Badge>}
        <Button variant="primary" onClick={handleCreate} disabled={isCreating}>
          {isCreating ? (
            <>
              <Spinner />
              <span>Creating…</span>
            </>
          ) : (
            <>
              <Icon name="plus" size={16} />
              <span>
                New<span className="hidden sm:inline"> document</span>
              </span>
            </>
          )}
        </Button>
      </AppHeader>

      <main className="mx-auto w-full max-w-[1120px] px-4 pt-7 pb-24 sm:px-8 sm:pt-10">
        <section className="mb-8 flex flex-wrap items-end justify-between gap-5 max-sm:items-stretch">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.08em] text-accent uppercase">
              Workspace
            </p>
            <h1 className="font-display text-[clamp(30px,5vw,42px)] leading-[1.1] font-semibold tracking-[-0.03em] [font-variation-settings:'opsz'_96]">
              Your documents
            </h1>
            <p className="mt-2.5 text-[15px] text-ink-2">
              {isLoading
                ? "Gathering your drafts…"
                : hasDocuments
                  ? `${documents.length} ${documents.length === 1 ? "document" : "documents"}, most recently edited first.`
                  : "Everything you write will live here."}
            </p>
          </div>

          {hasDocuments && (
            <label className="relative w-full sm:w-[300px]">
              <Icon
                name="search"
                size={16}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-3"
              />
              <input
                type="search"
                className="h-[38px] w-full rounded-md border border-line-strong bg-surface-1 pr-3 pl-9 text-sm transition outline-none placeholder:text-ink-3 focus:border-accent/30 focus:ring-3 focus:ring-accent/12"
                placeholder="Search documents"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search documents"
              />
            </label>
          )}
        </section>

        {actionError && (
          <div
            className="mb-6 flex items-start gap-2.5 rounded-md border border-danger/30 bg-danger/12 px-3.5 py-3 text-sm text-danger"
            role="alert"
          >
            <Icon name="alert" size={16} className="mt-px flex-none" />
            <p className="flex-1">{actionError}</p>
            <button
              type="button"
              className="grid place-items-center rounded-sm p-0.5 opacity-80 hover:opacity-100"
              onClick={() => setActionError(null)}
              aria-label="Dismiss"
            >
              <Icon name="close" size={14} />
            </button>
          </div>
        )}

        {isLoading && (
          <div
            className="grid grid-cols-[repeat(auto-fill,minmax(min(250px,100%),1fr))] gap-4"
            aria-busy="true"
            aria-label="Loading documents"
          >
            {Array.from({ length: SKELETON_COUNT }, (_, i) => (
              <div key={i} className="rounded-lg border border-line bg-surface-1 px-2 pt-2 pb-4">
                <Skeleton className="h-28 rounded-[10px]" />
                <Skeleton className="mx-2 mt-4 h-3 w-3/5" />
                <Skeleton className="mx-2 mt-2.5 h-2.5 w-1/3" />
              </div>
            ))}
          </div>
        )}

        {error && (
          <div
            className="mb-6 flex items-center gap-2.5 rounded-md border border-danger/30 bg-danger/12 px-3.5 py-3 text-sm text-danger"
            role="alert"
          >
            <Icon name="alert" size={16} className="flex-none" />
            <p className="flex-1">{error}</p>
            <Button onClick={() => void refresh()}>Try again</Button>
          </div>
        )}

        {showEmpty && (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-line-strong bg-surface-1 bg-[radial-gradient(360px_200px_at_50%_0,rgb(233_184_114/0.12),transparent_70%)] px-5 py-[72px] text-center">
            <div className="mb-3.5 drop-shadow-[0_12px_28px_rgb(233_184_114/0.25)]">
              <LogoMark size={64} />
            </div>
            <h2 className="font-display text-[26px] font-semibold tracking-[-0.02em]">
              Your nest is empty
            </h2>
            <p className="mb-3.5 max-w-[380px] text-ink-2">
              A blank page is the best place to start. Create your first document and give your
              ideas somewhere to land.
            </p>
            <Button variant="primary" size="lg" onClick={handleCreate} disabled={isCreating}>
              <Icon name="plus" size={16} />
              Create your first document
            </Button>
          </div>
        )}

        {showNoMatches && (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-line-strong bg-surface-1 px-5 py-[72px] text-center">
            <h2 className="font-display text-[26px] font-semibold tracking-[-0.02em]">
              No matches
            </h2>
            <p className="mb-3.5 max-w-[380px] text-ink-2">
              Nothing is titled “{query.trim()}”. Try a different search.
            </p>
            <Button onClick={() => setQuery("")}>Clear search</Button>
          </div>
        )}

        {visibleDocuments.length > 0 && (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(250px,100%),1fr))] gap-4">
            {visibleDocuments.map((doc, index) => (
              <DocumentCard
                key={doc.id}
                document={doc}
                index={index}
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
