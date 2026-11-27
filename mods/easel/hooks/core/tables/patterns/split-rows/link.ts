/**
 * A markdown link that fills its cell: the cell keeps the label.
 *
 * The optional quoted title (`[label](url "hint")`) is the hover hint the
 * assistant authors; it is captured so the renderer can show it as a tooltip
 * instead of dropping it.
 */
export const LINK = /^\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/

/**
 * The hover hint of a markdown link, or an empty string when it has none.
 *
 * @param match the result of matching {@link LINK} against a link cell
 * @returns the title text, or an empty string when the link has no title
 */
export function linkHint(match: RegExpMatchArray): string {
  return match[3] ?? ''
}
