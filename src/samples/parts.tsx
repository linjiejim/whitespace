import * as React from "react"

/*
 * What samples are drawn with. A sample is a picture of an invented product, good or bad on purpose, so its colours,
 * sizes and gaps are plain values in inline styles: they are the lesson's data, not this site's design. This folder
 * is the one place the design guards don't read (design-guard.config.json, `ignore`).
 *
 * Marks the course measures by (lab/measure.ts, lab/Redesign.tsx): data-k names a piece so it can slide between
 * versions, data-t is text to read, data-fill a coloured shape, data-stack a column whose gaps are read.
 */

export type TextLook = {
  size: number
  weight?: number
  color: string
  bg?: string
  /** Vertical, horizontal. */
  pad?: [number, number]
  radius?: number
  /** A ratio, as CSS line-height. */
  lh?: number
  border?: string
}

export const textCss = (s: TextLook): React.CSSProperties => ({
  margin: 0,
  fontSize: s.size,
  fontWeight: s.weight ?? 400,
  lineHeight: s.lh ?? 1.4,
  color: s.color,
  background: s.bg,
  borderRadius: s.radius,
  // only when set: React warns when a shorthand and a longhand (a sample's own paddingBottom) come and go together
  ...(s.pad ? { padding: `${s.pad[0]}px ${s.pad[1]}px` } : {}),
  ...(s.border ? { border: `1px solid ${s.border}` } : {}),
})

/** A piece of text in a sample. */
export function T({ k, s, style, children }: { k?: string; s: TextLook; style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div data-k={k} data-t="" style={{ ...textCss(s), ...style }}>
      {children}
    </div>
  )
}

/** A column with its own gap before each child: `gaps[i]` sits between child i and i + 1. */
export function Stack({ gaps, align = "stretch", style, children }: { gaps: number | number[]; align?: React.CSSProperties["alignItems"]; style?: React.CSSProperties; children: React.ReactNode }) {
  const items = React.Children.toArray(children)
  return (
    <div data-stack="" style={{ display: "flex", flexDirection: "column", alignItems: align, ...style }}>
      {items.map((child, i) => (
        <div key={i} style={{ marginTop: i === 0 ? 0 : typeof gaps === "number" ? gaps : (gaps[i - 1] ?? 0), maxWidth: "100%" }}>
          {child}
        </div>
      ))}
    </div>
  )
}

/** Paint-only changes glide; anything that moves layout is animated by the player instead. */
export const GLIDE = "background-color .65s, border-color .65s, border-radius .65s, box-shadow .65s"
