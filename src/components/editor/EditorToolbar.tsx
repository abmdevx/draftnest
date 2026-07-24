import type { Editor } from "@tiptap/react"
import { useEditorState } from "@tiptap/react"

import {
  FONT_FAMILY_OPTIONS,
  FONT_SIZE_OPTIONS,
  HEADING_OPTIONS,
} from "@/components/editor/toolbar-options"

interface EditorToolbarProps {
  editor: Editor | null
}

type TextAlign = "left" | "center" | "right" | "justify"

const UNSET = "unset"
const toSelectValue = (value: string) => value || UNSET
const fromSelectValue = (value: string) => (value === UNSET ? "" : value)

/** A single toolbar button. Highlights itself when `active` is true. */
function ToolbarButton({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className={`toolbar-btn${active ? " active" : ""}`}
      aria-pressed={active}
      aria-label={label}
      onClick={onClick}
      title={label}
    >
      {label}
    </button>
  )
}

/**
 * The formatting toolbar for the document editor. Reads live formatting
 * state via `useEditorState` (so only this component re-renders when the
 * selection/marks change) and dispatches Tiptap commands on interaction.
 */
export function EditorToolbar({ editor }: EditorToolbarProps) {
  const state = useEditorState({
    editor,
    selector: (ctx) => {
      const ed = ctx.editor
      if (!ed) return null
      return {
        bold: ed.isActive("bold"),
        italic: ed.isActive("italic"),
        underline: ed.isActive("underline"),
        strike: ed.isActive("strike"),
        highlight: ed.isActive("highlight"),
        bulletList: ed.isActive("bulletList"),
        orderedList: ed.isActive("orderedList"),
        heading:
          ed.isActive("heading", { level: 1 })
            ? "1"
            : ed.isActive("heading", { level: 2 })
              ? "2"
              : ed.isActive("heading", { level: 3 })
                ? "3"
                : "paragraph",
        textAlign: (["left", "center", "right", "justify"] as const).find(
          (align) => ed.isActive({ textAlign: align })
        ) ?? "left",
        fontFamily: (ed.getAttributes("textStyle").fontFamily as string) ?? "",
        fontSize: (ed.getAttributes("textStyle").fontSize as string) ?? "",
      }
    },
  })

  if (!editor || !state) return null

  return (
    <div className="toolbar">
      <select
        value={state.heading}
        onChange={(e) => {
          const value = e.target.value
          if (value === "paragraph") {
            editor.chain().focus().setParagraph().run()
          } else {
            editor
              .chain()
              .focus()
              .toggleHeading({ level: Number(value) as 1 | 2 | 3 })
              .run()
          }
        }}
      >
        {HEADING_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <select
        value={toSelectValue(state.fontFamily)}
        onChange={(e) => {
          const value = fromSelectValue(e.target.value)
          if (value) {
            editor.chain().focus().setFontFamily(value).run()
          } else {
            editor.chain().focus().unsetFontFamily().run()
          }
        }}
      >
        {FONT_FAMILY_OPTIONS.map((option) => (
          <option key={option.label} value={toSelectValue(option.value)}>
            {option.label}
          </option>
        ))}
      </select>

      <select
        value={toSelectValue(state.fontSize)}
        onChange={(e) => {
          const value = fromSelectValue(e.target.value)
          if (value) {
            editor.chain().focus().setFontSize(value).run()
          } else {
            editor.chain().focus().unsetFontSize().run()
          }
        }}
      >
        {FONT_SIZE_OPTIONS.map((option) => (
          <option key={option.label} value={toSelectValue(option.value)}>
            {option.label}
          </option>
        ))}
      </select>

      <span className="toolbar-divider" />

      <ToolbarButton
        label="Bold"
        active={state.bold}
        onClick={() => editor.chain().focus().toggleBold().run()}
      />
      <ToolbarButton
        label="Italic"
        active={state.italic}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      />
      <ToolbarButton
        label="Underline"
        active={state.underline}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      />
      <ToolbarButton
        label="Strike"
        active={state.strike}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      />
      <ToolbarButton
        label="Highlight"
        active={state.highlight}
        onClick={() => editor.chain().focus().toggleHighlight().run()}
      />

      <span className="toolbar-divider" />

      <ToolbarButton
        label="Bullet list"
        active={state.bulletList}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      />
      <ToolbarButton
        label="Numbered list"
        active={state.orderedList}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      />

      <span className="toolbar-divider" />

      <ToolbarButton
        label="Left"
        active={state.textAlign === "left"}
        onClick={() => editor.chain().focus().setTextAlign("left" satisfies TextAlign).run()}
      />
      <ToolbarButton
        label="Center"
        active={state.textAlign === "center"}
        onClick={() => editor.chain().focus().setTextAlign("center" satisfies TextAlign).run()}
      />
      <ToolbarButton
        label="Right"
        active={state.textAlign === "right"}
        onClick={() => editor.chain().focus().setTextAlign("right" satisfies TextAlign).run()}
      />
      <ToolbarButton
        label="Justify"
        active={state.textAlign === "justify"}
        onClick={() => editor.chain().focus().setTextAlign("justify" satisfies TextAlign).run()}
      />
    </div>
  )
}
