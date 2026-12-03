import { EditorContent, useEditor, type JSONContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import TextAlign from "@tiptap/extension-text-align"
import { TextStyleKit } from "@tiptap/extension-text-style"
import Highlight from "@tiptap/extension-highlight"
import { useEffect } from "react"

import { EditorStatusBar } from "@/components/editor/EditorStatusBar"
import { EditorToolbar } from "@/components/editor/EditorToolbar"

interface TiptapEditorProps {
  /** Initial Tiptap JSON content. Only read on mount. */
  content: JSONContent
  /** Fired on every document change with the current Tiptap JSON. */
  onChange: (content: JSONContent) => void
  editable?: boolean
}

/**
 * A reusable, self-contained rich text editor: toolbar + editable surface.
 * Content is exchanged as Tiptap JSON (never HTML) so it can be persisted
 * directly to Supabase and re-hydrated losslessly.
 */
export function TiptapEditor({
  content,
  onChange,
  editable = true,
}: TiptapEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyleKit,
      Highlight.configure({ multicolor: false }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],
    content,
    editable,
    immediatelyRender: true,
    shouldRerenderOnTransaction: false,
    editorProps: {
      attributes: {
        class: "editor-content",
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getJSON())
    },
  })

  useEffect(() => {
    if (!editor) return
    const current = JSON.stringify(editor.getJSON())
    const next = JSON.stringify(content)
    if (current === next) return // nothing actually changed, don't fight the user's cursor
    editor.commands.setContent(content, { emitUpdate: false })
  }, [content, editor])

  return (
    <div className="flex flex-col gap-3">
      <EditorToolbar editor={editor} />
      <div className="min-h-[62vh] py-2 sm:py-10">
        <EditorContent editor={editor} />
      </div>
      <EditorStatusBar editor={editor} />
    </div>
  )
}
