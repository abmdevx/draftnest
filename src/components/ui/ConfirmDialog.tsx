import { useEffect } from "react"

import { Button } from "@/components/ui/Button"

interface ConfirmDialogProps {
  title: string
  description: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

/** Minimal modal confirmation. Escape or a backdrop click cancels. */
export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onCancel])

  return (
    <div
      className="fixed inset-0 z-60 grid animate-fade place-items-center bg-[#050608]/65 p-5 backdrop-blur-sm"
      onMouseDown={onCancel}
    >
      <div
        className="w-full max-w-[400px] animate-pop rounded-xl border border-line-strong bg-surface-2 p-[22px] shadow-lg"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-desc"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <h2 id="confirm-title" className="mb-1.5 text-[17px] font-semibold tracking-[-0.01em]">
          {title}
        </h2>
        <p id="confirm-desc" className="text-sm break-words text-ink-2">
          {description}
        </p>
        <div className="mt-[22px] flex justify-end gap-2">
          <Button variant="ghost" onClick={onCancel} autoFocus>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
