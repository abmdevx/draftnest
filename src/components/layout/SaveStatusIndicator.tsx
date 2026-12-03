import { Icon } from "@/components/ui/Icon"
import { Spinner } from "@/components/ui/Spinner"
import type { SaveStatus } from "@/types/document"

interface SaveStatusIndicatorProps {
  status: SaveStatus
  hasUnsavedChanges?: boolean
  isOnline?: boolean
}

type Tone = "idle" | "saving" | "unsaved" | "saved" | "offline" | "error"

interface Display {
  tone: Tone
  label: string
}

const TONE_TEXT: Record<Tone, string> = {
  idle: "text-ink-3",
  saving: "text-ink-3",
  unsaved: "text-accent",
  saved: "text-success",
  offline: "text-warn",
  error: "text-danger",
}

/** Collapses save state, dirty state and connectivity into one clear message. */
function describe(status: SaveStatus, hasUnsavedChanges: boolean, isOnline: boolean): Display {
  if (status === "saving") return { tone: "saving", label: "Saving…" }
  if (status === "error") return { tone: "error", label: "Failed to save" }
  if (hasUnsavedChanges) {
    return isOnline
      ? { tone: "unsaved", label: "Unsaved changes" }
      : { tone: "offline", label: "Offline · unsaved" }
  }
  if (status === "offline") return { tone: "offline", label: "Saved locally" }
  if (status === "saved") return { tone: "saved", label: "Saved" }
  if (!isOnline) return { tone: "offline", label: "Offline" }
  return { tone: "idle", label: "" }
}

export function SaveStatusIndicator({
  status,
  hasUnsavedChanges = false,
  isOnline = true,
}: SaveStatusIndicatorProps) {
  const { tone, label } = describe(status, hasUnsavedChanges, isOnline)

  return (
    <span
      className={`inline-flex min-w-0 items-center justify-end gap-[7px] text-[13px] font-medium whitespace-nowrap ${TONE_TEXT[tone]}`}
      role="status"
      aria-live="polite"
    >
      {label && (
        <>
          {tone === "saving" ? (
            <Spinner />
          ) : tone === "saved" ? (
            <Icon name="check" size={14} />
          ) : tone === "error" ? (
            <Icon name="alert" size={14} />
          ) : (
            <span className="size-[7px] flex-none rounded-full bg-current" aria-hidden="true" />
          )}
          {/* On phones only errors keep their text; other states show just the dot. */}
          <span className={tone === "error" ? "" : "hidden sm:inline"}>{label}</span>
        </>
      )}
    </span>
  )
}
