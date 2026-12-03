import type { Editor } from "@tiptap/react"
import { useEditorState } from "@tiptap/react"

interface EditorStatusBarProps {
  editor: Editor | null
}

/** Floating word / character count. Read-only; never touches editor content. */
export function EditorStatusBar({ editor }: EditorStatusBarProps) {
  const counts = useEditorState({
    editor,
    selector: (ctx) => {
      const text = ctx.editor?.getText() ?? ""
      const trimmed = text.trim()
      return {
        words: trimmed ? trimmed.split(/\s+/).length : 0,
        characters: trimmed.length,
      }
    },
  })

  if (!counts) return null

  return (
    <div
      className="sticky bottom-3 inline-flex items-center gap-2.5 self-center rounded-full border border-line bg-surface-2/85 px-3.5 py-1.5 text-xs font-medium text-ink-3 tabular-nums backdrop-blur-md"
      aria-label="Document statistics"
    >
      <span>{counts.words.toLocaleString()} {counts.words === 1 ? "word" : "words"}</span>
      <span className="size-[3px] rounded-full bg-ink-3/60" aria-hidden="true" />
      <span>{counts.characters.toLocaleString()} characters</span>
    </div>
  )
}
