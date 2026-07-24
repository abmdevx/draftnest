// src/hooks/useOfflineSync.ts
import { useEffect } from "react"
import type { JSONContent } from "@tiptap/react"

import { getDraft, markSynced } from "@/utils/offlineDraft"
import { updateDocumentContent } from "@/services/documentService"

interface UseOfflineSyncOptions {
  onSynced?: (content: JSONContent) => void
}

export function useOfflineSync(id: string | undefined, options?: UseOfflineSyncOptions) {
  useEffect(() => {
    if (!id) return

    function flush() {
      const draft = getDraft(id!)
      if (!draft?.dirty) return

      updateDocumentContent(id!, draft.content)
        .then(() => {
          markSynced(id!, draft.content)
          options?.onSynced?.(draft.content)
        })
        .catch(() => {
          // still offline or the request failed — stays dirty, retried on next reconnect
        })
    }

    window.addEventListener("online", flush)
    if (navigator.onLine) flush()

    return () => window.removeEventListener("online", flush)
  }, [id, options])
}