import type { Editor } from "@tiptap/react"
import { useEditorState } from "@tiptap/react"

import { Icon, type IconName } from "@/components/ui/Icon"
import {
  FONT_FAMILY_OPTIONS,
  FONT_SIZE_OPTIONS,
  HEADING_OPTIONS,
} from "@/components/editor/toolbar-options"

interface EditorToolbarProps {
  editor: Editor | null
}

type TextAlign = "left" | "center" | "right" | "justify"

const SELECT_BASE =
  "select-chevron h-8 cursor-pointer appearance-none rounded-md border border-transparent bg-transparent py-0 pr-7 pl-2.5 text-[13px] font-medium text-ink transition duration-150 hover:bg-surface-3"
const OPTION = "bg-surface-3 text-ink"
const GROUP = "flex flex-none items-center gap-0.5"
const DIVIDER = "mx-1 h-5 w-px flex-none bg-line-strong"

const UNSET = "unset"
const toSelectValue = (value: string) => value || UNSET
const fromSelectValue = (value: string) => (value === UNSET ? "" : value)

/** A single icon toolbar button. Highlights itself when `active` is true. */
function ToolbarButton({
  label,
  icon,
  active = false,
  disabled = false,
  onClick,
}: {
  label: string
  icon: IconName
  active?: boolean
  disabled?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className={`grid h-8 w-[30px] flex-none place-items-center rounded-md border p-0 transition duration-150 disabled:cursor-not-allowed disabled:opacity-35 ${
        active
          ? "border-accent/30 bg-accent/12 text-accent"
          : "border-transparent bg-transparent text-ink-2 hover:bg-surface-3 hover:text-ink"
      }`}
      aria-pressed={active}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      title={label}
    >
      <Icon name={icon} size={17} />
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
        blockquote: ed.isActive("blockquote"),
        codeBlock: ed.isActive("codeBlock"),
        canUndo: ed.can().undo(),
        canRedo: ed.can().redo(),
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
    <div
      className="sticky top-[70px] z-20 flex flex-nowrap items-center gap-1 overflow-x-auto rounded-md border border-line-strong bg-surface-2/85 p-1.5 shadow-pop backdrop-blur-md backdrop-saturate-150 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:rounded-lg"
      role="toolbar"
      aria-label="Formatting"
    >
      <div className={GROUP}>
        <ToolbarButton
          label="Undo"
          icon="undo"
          disabled={!state.canUndo}
          onClick={() => editor.chain().focus().undo().run()}
        />
        <ToolbarButton
          label="Redo"
          icon="redo"
          disabled={!state.canRedo}
          onClick={() => editor.chain().focus().redo().run()}
        />
      </div>

      <span className={DIVIDER} />

      <div className={GROUP}>
        <select
          className={`${SELECT_BASE} min-w-[108px]`}
          aria-label="Text style"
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
            <option key={option.value} value={option.value} className={OPTION}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          className={`${SELECT_BASE} min-w-[96px]`}
          aria-label="Font family"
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
            <option key={option.label} value={toSelectValue(option.value)} className={OPTION}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          className={`${SELECT_BASE} min-w-20`}
          aria-label="Font size"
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
            <option key={option.label} value={toSelectValue(option.value)} className={OPTION}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <span className={DIVIDER} />

      <div className={GROUP}>
        <ToolbarButton
          label="Bold"
          icon="bold"
          active={state.bold}
          onClick={() => editor.chain().focus().toggleBold().run()}
        />
        <ToolbarButton
          label="Italic"
          icon="italic"
          active={state.italic}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        />
        <ToolbarButton
          label="Underline"
          icon="underline"
          active={state.underline}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        />
        <ToolbarButton
          label="Strike"
          icon="strike"
          active={state.strike}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        />
        <ToolbarButton
          label="Highlight"
          icon="highlight"
          active={state.highlight}
          onClick={() => editor.chain().focus().toggleHighlight().run()}
        />
      </div>

      <span className={DIVIDER} />

      <div className={GROUP}>
        <ToolbarButton
          label="Bullet list"
          icon="bulletList"
          active={state.bulletList}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        />
        <ToolbarButton
          label="Numbered list"
          icon="orderedList"
          active={state.orderedList}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        />
        <ToolbarButton
          label="Quote"
          icon="quote"
          active={state.blockquote}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        />
        <ToolbarButton
          label="Code block"
          icon="codeBlock"
          active={state.codeBlock}
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        />
      </div>

      <span className={DIVIDER} />

      <div className={GROUP}>
        <ToolbarButton
          label="Align left"
          icon="alignLeft"
          active={state.textAlign === "left"}
          onClick={() => editor.chain().focus().setTextAlign("left" satisfies TextAlign).run()}
        />
        <ToolbarButton
          label="Align center"
          icon="alignCenter"
          active={state.textAlign === "center"}
          onClick={() => editor.chain().focus().setTextAlign("center" satisfies TextAlign).run()}
        />
        <ToolbarButton
          label="Align right"
          icon="alignRight"
          active={state.textAlign === "right"}
          onClick={() => editor.chain().focus().setTextAlign("right" satisfies TextAlign).run()}
        />
        <ToolbarButton
          label="Justify"
          icon="alignJustify"
          active={state.textAlign === "justify"}
          onClick={() => editor.chain().focus().setTextAlign("justify" satisfies TextAlign).run()}
        />
      </div>
    </div>
  )
}
