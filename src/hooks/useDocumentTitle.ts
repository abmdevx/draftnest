import { useEffect } from "react"

import { APP_NAME, APP_TAGLINE } from "@/lib/brand"

/** Keeps the browser tab title in sync: "Title — Draftnest". */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    // `window.document` — pages use a local variable named `document` too.
    window.document.title = title ? `${title} — ${APP_NAME}` : `${APP_NAME} — ${APP_TAGLINE}`
  }, [title])
}
