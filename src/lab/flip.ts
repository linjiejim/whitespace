/*
 * Moving a sample from one version to the next: note where every keyed piece is, let the page change, then slide
 * each piece from where it was. No imports, so the home page can use it without the lab.
 */

export type Snap = { x: number; y: number; w: number; h: number; size: number; color: string; bg: string }

export function snapshot(board: HTMLElement): Map<string, Snap> {
  const out = new Map<string, Snap>()
  board.querySelectorAll<HTMLElement>("[data-k]").forEach((el) => {
    const r = el.getBoundingClientRect()
    const css = getComputedStyle(el)
    out.set(el.dataset.k!, { x: r.left, y: r.top, w: r.width, h: r.height, size: parseFloat(css.fontSize) || 1, color: css.color, bg: css.backgroundColor })
  })
  return out
}

const MOVE: KeyframeAnimationOptions = { duration: 650, easing: "cubic-bezier(.2,.7,.2,1)" }

/** Slide every keyed piece from where it was to where it is (FLIP). Text scales by its size, shapes by their box. */
export function slide(board: HTMLElement, from: Map<string, Snap>, scale: number, focus: string[] = []) {
  board.querySelectorAll<HTMLElement>("[data-k]").forEach((el) => {
    if (typeof el.animate !== "function") return
    const old = from.get(el.dataset.k!)
    const css = getComputedStyle(el)
    if (!old) return void el.animate([{ opacity: 0 }, { opacity: 1 }], MOVE)
    const r = el.getBoundingClientRect()
    const shape = !el.hasAttribute("data-t")
    const sx = shape ? old.w / (r.width || 1) : old.size / (parseFloat(css.fontSize) || 1)
    const sy = shape ? old.h / (r.height || 1) : sx
    el.style.transformOrigin = "0 0"
    el.animate(
      [
        { transform: `translate(${(old.x - r.left) / scale}px, ${(old.y - r.top) / scale}px) scale(${sx}, ${sy})`, color: old.color, backgroundColor: old.bg },
        { transform: "none", color: css.color, backgroundColor: css.backgroundColor },
      ],
      MOVE,
    )
    if (focus.includes(el.dataset.k!)) {
      el.animate([{ outline: "2px solid transparent", outlineOffset: "8px" }, { outline: "2px solid var(--cat-pink)", outlineOffset: "4px", offset: 0.4 }, { outline: "2px solid transparent", outlineOffset: "4px" }], { duration: 1500, delay: 500 })
    }
  })
}
