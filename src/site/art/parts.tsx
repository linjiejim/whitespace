import * as React from "react"
import { catVar } from "jim-learn/kit/lib"
import { trace } from "@/lab/colors"

/*
 * What every lesson's drawing is made of. One picture says one thing: the page is drawn in greys, and a single colour,
 * the one the course already uses for that meaning (lab/colors.ts), marks what the lesson is about. Everything is drawn
 * from theme colours, so the same drawing works in light and dark.
 *
 * The canvas is 320 × 180. Keep 16 clear on every side.
 */

export const INK = "var(--foreground)"
export { catVar, trace }

/** Four greys, all of them the text colour let through: how strongly a thing speaks. */
const STRENGTH = { ink: 0.88, mid: 0.44, soft: 0.2, faint: 0.09 }
export type Tone = keyof typeof STRENGTH

/** A line of text, a block, a button's shape: a rounded box in one of the greys, or in a colour. */
export function Bar({ x, y, w, h = 6, r, tone = "soft", color, ...rest }: { x: number; y: number; w: number; h?: number; r?: number; tone?: Tone; color?: string } & Omit<React.SVGProps<SVGRectElement>, "x" | "y" | "r" | "color">) {
  return <rect x={x} y={y} width={w} height={h} rx={r ?? Math.min(h / 2, 3)} fill={color ?? INK} fillOpacity={color ? (tone === "ink" ? 1 : STRENGTH[tone] * 1.4) : STRENGTH[tone]} {...rest} />
}

/** Lines of text under each other. */
export function Rows({ x, y, w, gap = 11, h = 5, tone = "soft", color, end }: { x: number; y: number; w: number[]; gap?: number; h?: number; tone?: Tone; color?: string; /** Set flush right: `x` is the right edge. */ end?: boolean }) {
  return w.map((width, i) => <Bar key={i} x={end ? x - width : x} y={y + i * gap} w={width} h={h} tone={tone} color={color} />)
}

/** A sheet lying on the stage: a page, a card, a dialog, a phone. */
export function Paper({ x, y, w, h, r = 8, children }: { x: number; y: number; w: number; h: number; r?: number; children?: React.ReactNode }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={r} className="fill-popover" stroke={INK} strokeOpacity={0.16} />
      {children}
    </>
  )
}

/** A button: solid for the one that matters, outlined for the rest. With words, they are written on it. */
export function Press({ x, y, w, h = 20, r = 5, kind = "solid", color = INK, children }: { x: number; y: number; w: number; h?: number; r?: number; kind?: "solid" | "outline"; color?: string; children?: string }) {
  const solid = kind === "solid"
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={solid ? color : "none"} fillOpacity={color === INK ? 0.88 : 1} stroke={solid ? "none" : color} strokeOpacity={color === INK ? 0.34 : 1} strokeWidth={1.25} />
      {children && (
        <Word x={x + w / 2} y={y + h / 2} size={Math.min(14, h * 0.52)} middle className={solid ? "fill-background" : undefined}>
          {children}
        </Word>
      )}
    </>
  )
}

/** A word, set on its baseline at `y`, or centred on the point with `middle`. */
export function Word({ x, y, size = 12, weight = 500, tone = "ink", color, end, middle, mono, className, children }: { x: number; y: number; size?: number; weight?: number; tone?: Tone; color?: string; end?: boolean; middle?: boolean; mono?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <text
      x={x}
      y={middle ? y + size * 0.36 : y}
      fontSize={size}
      fontWeight={weight}
      textAnchor={middle ? "middle" : end ? "end" : "start"}
      fill={className ? undefined : (color ?? INK)}
      fillOpacity={className || color ? 1 : Math.min(1, STRENGTH[tone] * 1.35)}
      className={[mono && "font-mono", className].filter(Boolean).join(" ") || undefined}
    >
      {children}
    </text>
  )
}

/** A distance, in the colour distances have in the lessons. */
export function Gap({ x, y, w, h, color = trace.gap }: { x: number; y: number; w: number; h: number; color?: string }) {
  return <rect x={x} y={y} width={w} height={h} fill={color} fillOpacity={0.2} />
}

/** A thin line: a baseline, an edge, a connection. */
export function Line({ d, color = INK, tone = "mid", width = 1.25, dash }: { d: string; color?: string; tone?: Tone; width?: number; dash?: boolean }) {
  return <path d={d} fill="none" stroke={color} strokeOpacity={color === INK ? STRENGTH[tone] : 1} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ? "3 4" : undefined} />
}

/** An arrow from left to right: this becomes that. */
export function Arrow({ x, y, w = 28, tone = "mid" }: { x: number; y: number; w?: number; tone?: Tone }) {
  return <Line d={`M${x} ${y}h${w}m-6 -5l6 5l-6 5`} tone={tone} width={1.75} />
}

export function Dot({ x, y, r, tone = "soft", color }: { x: number; y: number; r: number; tone?: Tone; color?: string }) {
  return <circle cx={x} cy={y} r={r} fill={color ?? INK} fillOpacity={color ? (tone === "ink" ? 1 : STRENGTH[tone] * 1.4) : STRENGTH[tone]} />
}

/** Right or wrong, in a small disc. */
export function Mark({ x, y, ok, r = 7 }: { x: number; y: number; ok?: boolean; r?: number }) {
  const k = r / 7
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={ok ? trace.good : trace.bad} />
      <path d={ok ? `M${x - 3 * k} ${y + 0.2 * k}l${2.2 * k} ${2.3 * k}l${4 * k} ${-4.6 * k}` : `M${x - 2.4 * k} ${y - 2.4 * k}l${4.8 * k} ${4.8 * k}m0 ${-4.8 * k}l${-4.8 * k} ${4.8 * k}`} fill="none" className="stroke-background" strokeWidth={1.6 * k} strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}
