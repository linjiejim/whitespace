/**
 * Reading a sample off the page. Every number the course shows about a design (how many type sizes, how many left
 * edges, how many different gaps, how many colours, the lowest contrast) is measured from the rendered DOM, never
 * written by hand, so it can't disagree with the picture.
 *
 * What counts is marked in the sample:
 *   data-t      a piece of text: its size, left edge, colour and background are read
 *   data-fill   a shape whose fill counts as a colour
 *   data-stack  a container whose children's vertical gaps are read
 *   data-right  text set against its right edge (a column of prices): that edge is the line it sits on
 */

export type Rgba = { r: number; g: number; b: number; a: number }

/** A colour as getComputedStyle writes it (the two rgb notations, with or without alpha). Hex too, for tests and samples. */
export function parseColor(value: string): Rgba | null {
  const hex = value.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)
  if (hex) {
    const h = hex[1].length === 3 ? [...hex[1]].map((c) => c + c).join("") : hex[1]
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: 1 }
  }
  const fn = value.match(/^rgba?\(([^)]+)\)$/i)
  if (!fn) return null
  const n = fn[1].split(/[\s,/]+/).filter(Boolean).map((p) => (p.endsWith("%") ? parseFloat(p) / 100 : parseFloat(p)))
  if (n.length < 3 || n.some(Number.isNaN)) return null
  return { r: n[0], g: n[1], b: n[2], a: n[3] ?? 1 }
}

/** A translucent colour as it looks on an opaque one. */
export function over(top: Rgba, base: Rgba): Rgba {
  const mix = (a: number, b: number) => a * top.a + b * (1 - top.a)
  return { r: mix(top.r, base.r), g: mix(top.g, base.g), b: mix(top.b, base.b), a: 1 }
}

/** WCAG relative luminance, 0 (black) to 1 (white). */
export function luminance({ r, g, b }: Rgba): number {
  const lin = (v: number) => {
    const s = v / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

/** WCAG contrast ratio, 1 to 21. */
export function contrastRatio(a: Rgba, b: Rgba): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** The same for two CSS colours; NaN-free: an unreadable colour counts as no contrast. */
export function contrastOf(fg: string, bg: string): number {
  const f = parseColor(fg)
  const b = parseColor(bg)
  return f && b ? contrastRatio(over(f, b), b) : 1
}

const WHITE: Rgba = { r: 255, g: 255, b: 255, a: 1 }

/** What is really behind an element: its own fill and its ancestors', down to `root`, flattened. */
export function backgroundOf(el: Element, root: Element): Rgba {
  const layers: Rgba[] = []
  for (let e: Element | null = el; e; e = e.parentElement) {
    const c = parseColor(getComputedStyle(e).backgroundColor)
    if (c && c.a > 0) {
      layers.push(c)
      if (c.a >= 1) break
    }
    if (e === root) break
  }
  return layers.reverse().reduce((base, c) => over(c, base), WHITE)
}

const key = (c: Rgba) => [c.r, c.g, c.b].map(Math.round).join(",")

/** Values that are the same to the eye count once: 24 and 24.6 are one gap. */
export function distinct(values: number[], tolerance = 1.5): number[] {
  const out: number[] = []
  for (const v of [...values].sort((a, b) => a - b)) if (!out.length || v - out[out.length - 1] > tolerance) out.push(v)
  return out
}

export type GapMark = { x: number; y: number; size: number }

export type Reading = {
  /** Type sizes in px, smallest first. */
  sizes: number[]
  /** The vertical lines text sits on: left edges, or the right edge where it is set right. Px from the board's left. */
  edges: number[]
  /** Distinct vertical gaps. */
  gaps: number[]
  /** Where each gap is, for drawing it. */
  gapMarks: GapMark[]
  /** Fills and text colours, as "r,g,b". */
  colors: string[]
  /** Lowest text contrast on the board. */
  contrast: number
  /** The text that has it. */
  weakest: string
}

/** Measure a board. `scale` undoes the zoom it is shown at, so numbers are the design's own px. */
export function readBoard(root: HTMLElement, scale = 1): Reading {
  const box = root.getBoundingClientRect()
  const texts = [...root.querySelectorAll<HTMLElement>("[data-t]")]
  const sizes: number[] = []
  const edges: number[] = []
  const colors = new Set<string>()
  let contrast = Infinity
  let weakest = ""

  const paint = (el: Element) => {
    const c = parseColor(getComputedStyle(el).backgroundColor)
    if (c && c.a > 0) colors.add(key(backgroundOf(el, root)))
  }
  paint(root)
  root.querySelectorAll("[data-fill]").forEach(paint)
  for (const el of texts) {
    const css = getComputedStyle(el)
    sizes.push(parseFloat(css.fontSize) || 0)
    const r = el.getBoundingClientRect()
    edges.push(((el.hasAttribute("data-right") ? r.right : r.left) - box.left) / scale)
    paint(el)
    const bg = backgroundOf(el, root)
    const fg = parseColor(css.color)
    if (!fg) continue
    const shown = over(fg, bg)
    colors.add(key(shown))
    const ratio = contrastRatio(shown, bg)
    if (ratio < contrast) {
      contrast = ratio
      weakest = el.textContent?.trim() ?? ""
    }
  }

  const gapMarks: GapMark[] = []
  root.querySelectorAll<HTMLElement>("[data-stack]").forEach((stack) => {
    const rects = [...stack.children].map((c) => c.getBoundingClientRect()).filter((r) => r.height > 0)
    rects.slice(1).forEach((r, i) => {
      const size = (r.top - rects[i].bottom) / scale
      if (size > 0.5) gapMarks.push({ x: (stack.getBoundingClientRect().left - box.left) / scale, y: (rects[i].bottom - box.top) / scale, size })
    })
  })

  return {
    sizes: distinct(sizes, 0.4),
    edges: distinct(edges),
    gaps: distinct(gapMarks.map((g) => g.size)),
    gapMarks,
    colors: [...colors],
    contrast: Number.isFinite(contrast) ? contrast : 1,
    weakest,
  }
}
