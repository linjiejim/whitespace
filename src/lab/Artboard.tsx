import * as React from "react"
import { cn } from "jim-learn/kit/lib"
import { useWidth } from "jim-learn/kit/lab"
import { trace } from "./colors"
import { readBoard, type Reading } from "./measure"

/** What to draw over a sample: the vertical lines its text starts on, or the gaps between its blocks. */
export type Guides = "edges" | "gaps" | "none"

/** Below this a sample is no longer readable: the stage scrolls sideways instead of shrinking it further. */
const MIN_SCALE = 0.62

/**
 * A sample on the stage, drawn at the width it was designed for and shrunk to fit a narrower screen. A sample is a
 * picture of someone's product, so it keeps its own (light) colours when the course is in dark mode.
 *
 * `squint` blurs it: what still stands out is what people see first.
 */
export function Artboard({
  width,
  minHeight,
  squint,
  guides = "none",
  reading,
  boardRef,
  onScale,
  label,
  className,
  children,
}: {
  /** The width the sample was designed at, px. */
  width: number
  /** Room kept for the tallest version, so the page below doesn't jump. */
  minHeight?: number
  squint?: boolean
  guides?: Guides
  reading?: Reading | null
  boardRef?: React.Ref<HTMLDivElement>
  onScale?: (scale: number) => void
  /** What the picture is, for screen readers. */
  label?: string
  className?: string
  children: React.ReactNode
}) {
  const [frame, available] = useWidth<HTMLDivElement>(width)
  const scale = Math.max(MIN_SCALE, Math.min(1, available / width))
  React.useLayoutEffect(() => onScale?.(scale), [scale, onScale])
  return (
    // scrolls only when it has to: a scroll container clips shadows and fades its edge while pieces fly past it.
    // contain: the sample's width follows the frame's, so the frame's must never follow the sample's (it would flicker)
    <div ref={frame} className={cn("w-full contain-inline-size", available / width < MIN_SCALE && "overflow-x-auto", className)}>
      <div className="relative mx-auto" style={{ width, minHeight, zoom: scale }} role="group" aria-label={label}>
        <div ref={boardRef} data-board className="text-left transition-[filter] duration-(--duration-slow)" style={{ colorScheme: "light", filter: squint ? "blur(5px)" : undefined }}>
          {children}
        </div>
        {!squint && reading && guides !== "none" && <GuideLayer guides={guides} reading={reading} />}
      </div>
    </div>
  )
}

function GuideLayer({ guides, reading }: { guides: Guides; reading: Reading }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {guides === "edges" &&
        reading.edges.map((x) => <span key={x} className="absolute inset-y-0 border-l border-dashed" style={{ left: x, borderColor: trace.edge }} />)}
      {guides === "gaps" &&
        reading.gapMarks.map((g, i) => (
          <span key={i} className="absolute flex items-center" style={{ left: 0, right: 0, top: g.y, height: g.size, background: `color-mix(in oklab, ${trace.gap} 16%, transparent)` }}>
            <span className="tabular ml-0.5 rounded-xs bg-background px-0.5 text-caption font-medium" style={{ color: trace.gap }}>
              {Math.round(g.size)}
            </span>
          </span>
        ))}
    </div>
  )
}

/**
 * Measure a board after every render that changes `deps`. Returns the ref for <Artboard boardRef>, the reading, and
 * the callback for its `onScale`.
 */
export function useReading(deps: React.DependencyList) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [scale, setScale] = React.useState(1)
  const [reading, setReading] = React.useState<Reading | null>(null)
  React.useLayoutEffect(() => {
    if (ref.current) setReading(readBoard(ref.current, scale))
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the caller lists what changes the picture
  }, [scale, ...deps])
  return { ref, scale, setScale, reading }
}
