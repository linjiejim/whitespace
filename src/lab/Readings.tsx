import { LabReadouts, Readout } from "jim-learn/kit/lab"
import { trace } from "./colors"
import type { Reading } from "./measure"

export type Metric = "sizes" | "edges" | "gaps" | "colors" | "contrast"

const METRICS: Record<Metric, { label: string; color: string; read: (r: Reading) => string }> = {
  sizes: { label: "字号", color: trace.type, read: (r) => `${r.sizes.length} 种` },
  edges: { label: "边线", color: trace.edge, read: (r) => `${r.edges.length} 条` },
  gaps: { label: "间距", color: trace.gap, read: (r) => `${r.gaps.length} 种` },
  colors: { label: "颜色", color: trace.time, read: (r) => `${r.colors.length} 种` },
  contrast: { label: "最低对比度", color: trace.contrast, read: (r) => `${floor1(r.contrast)} : 1` },
}

/** One decimal, rounded down: 4.48 must not read as 4.5, the line it missed. */
export const floor1 = (v: number) => (Math.floor(v * 10 + 1e-6) / 10).toFixed(1)

export const ALL_METRICS: Metric[] = ["sizes", "edges", "gaps", "colors", "contrast"]

/**
 * Live numbers read off the sample; `before` puts the first version's number under each. While the first version is
 * the one on show (`original`), that line only says so, so the row keeps its height.
 */
export function Readings({ reading, before, original, show = ALL_METRICS, children }: { reading: Reading | null; before?: Reading | null; original?: boolean; show?: Metric[]; children?: React.ReactNode }) {
  if (!reading) return null
  return (
    <LabReadouts>
      {show.map((m) => {
        const { label, color, read } = METRICS[m]
        return <Readout key={m} label={label} color={color} value={read(reading)} sub={before ? (original ? "原稿" : `原稿 ${read(before)}`) : undefined} />
      })}
      {children}
    </LabReadouts>
  )
}
