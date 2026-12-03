/** Shared Tailwind class strings for buttons — usable on <button> and <Link>. */

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger"
export type ButtonSize = "md" | "lg"

const BASE =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border border-transparent font-medium leading-none no-underline transition duration-150 active:translate-y-px disabled:cursor-not-allowed"

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_4px_14px_-4px_rgb(233_184_114/0.45)] hover:bg-accent-hover disabled:border-line disabled:bg-surface-3 disabled:text-ink-3 disabled:shadow-none",
  secondary:
    "border-line-strong bg-surface-2 text-ink hover:bg-surface-3 disabled:opacity-45",
  ghost: "bg-transparent text-ink-2 hover:bg-surface-2 hover:text-ink disabled:opacity-45",
  danger:
    "border-danger/30 bg-danger/12 text-danger hover:bg-danger/20 disabled:opacity-45",
}

const SIZES: Record<ButtonSize, string> = {
  md: "h-9 px-3.5 text-sm",
  lg: "h-[42px] px-[18px] text-[15px]",
}

export function buttonClasses(
  variant: ButtonVariant = "secondary",
  size: ButtonSize = "md"
): string {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]}`
}

/** Square, borderless icon button (back arrow, "…" menu). */
export const ICON_BUTTON =
  "inline-grid size-[34px] flex-none place-items-center rounded-md border border-transparent bg-transparent p-0 text-ink-2 no-underline transition duration-150 hover:bg-surface-3 hover:text-ink"
