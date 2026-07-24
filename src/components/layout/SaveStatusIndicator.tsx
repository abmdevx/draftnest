import type { SaveStatus } from "@/types/document"

interface SaveStatusIndicatorProps {
  status: SaveStatus
}

const STATUS_LABEL: Record<SaveStatus, string> = {
  idle: "",
  saving: "Saving…",
  saved: "Saved",
  error: "Failed to save",
  offline: "Saved locally",
}

export function SaveStatusIndicator({ status }: SaveStatusIndicatorProps) {
  return (
    <span className={`save-status ${status}`} role="status" aria-live="polite">
      {STATUS_LABEL[status]}
    </span>
  )
}
