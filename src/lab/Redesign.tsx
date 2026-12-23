import * as React from "react"
import { ChevronLeft, ChevronRight, Eye, EyeOff, Pause, Play } from "lucide-react"
import { Button, Lab, LabStage, Readout, prefersReducedMotion } from "jim-learn/kit/lab"
import { IconButton } from "jim-learn/kit/ui"
import { Artboard, type Guides } from "./Artboard"
import { readBoard, type Reading } from "./measure"
import { ALL_METRICS, Readings, type Metric } from "./Readings"

/*
 * The course's signature piece: one sample, changed one step at a time. Each step is a small edit to the state the
 * step before left behind, with one line saying what changed and why; pieces slide from where they were to where
 * they are now, and the numbers underneath are measured off the page again.
 */

export type RedesignStep<S> = {
  /** Two to four characters naming the move: 亲密, 对齐. */
  title: string
  /** What changed and why, one or two short sentences. */
  note: string
  /** data-k of the pieces to point at. */
  focus?: string[]
  change: (s: S) => void
}

export type RedesignDef<S> = {
  title: string
  /** The width the sample is designed at. */
  width: number
  base: S
  baseNote: string
  steps: RedesignStep<S>[]
  render: (s: S) => React.ReactNode
}

/** Types a redesign's steps from its base. */
export const defineRedesign = <S,>(def: RedesignDef<S>) => def

/** Every version, the original first: each step edits a copy of the one before. */
export function versionsOf<S>(def: RedesignDef<S>): S[] {
  const out = [structuredClone(def.base)]
  for (const step of def.steps) {
    const next = structuredClone(out[out.length - 1])
    step.change(next)
    out.push(next)
  }
  return out
}

type Snap = { x: number; y: number; w: number; h: number; size: number; color: string; bg: string }

function snapshot(board: HTMLElement): Map<string, Snap> {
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
function play(board: HTMLElement, from: Map<string, Snap>, scale: number, focus: string[] = []) {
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

/** How long a caption needs: about eight characters a second, never under 2.6 s. */
const holdFor = (note: string) => Math.min(8000, Math.max(2600, 1200 + note.length * 125))

export function Redesign<S>({
  def,
  show = ALL_METRICS,
  guides = "none",
  hint,
  extra,
}: {
  def: RedesignDef<S>
  show?: Metric[]
  guides?: Guides
  hint?: React.ReactNode
  /** One more number, worked out from the version on show: its label and how to read it. */
  extra?: { label: string; read: (s: S) => string }
}) {
  const versions = React.useMemo(() => versionsOf(def), [def])
  const last = versions.length - 1
  const [at, setAt] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)
  const [squint, setSquint] = React.useState(false)
  const [scale, setScale] = React.useState(1)
  const [reading, setReading] = React.useState<Reading | null>(null)
  const [first, setFirst] = React.useState<Reading | null>(null)
  const [tallest, setTallest] = React.useState<number | undefined>()
  const board = React.useRef<HTMLDivElement>(null)
  const ghosts = React.useRef<HTMLDivElement>(null)
  const before = React.useRef<Map<string, Snap> | null>(null)
  const step = at > 0 ? def.steps[at - 1] : null
  const note = step ? step.note : def.baseNote

  const go = React.useCallback(
    (n: number) => {
      const next = Math.min(last, Math.max(0, n))
      if (board.current) before.current = snapshot(board.current)
      setAt(next)
    },
    [last],
  )

  // every version is laid out once, unseen, to know how much room the tallest one takes
  React.useLayoutEffect(() => {
    if (!ghosts.current) return
    setTallest(Math.ceil(Math.max(0, ...[...ghosts.current.children].map((c) => (c as HTMLElement).offsetHeight))))
  }, [versions])

  React.useLayoutEffect(() => {
    const el = board.current
    if (!el) return
    el.getAnimations?.({ subtree: true }).forEach((a) => a.cancel())
    const r = readBoard(el, scale)
    setReading(r)
    if (at === 0) setFirst(r)
    if (before.current && !prefersReducedMotion()) play(el, before.current, scale, at > 0 ? def.steps[at - 1].focus : undefined)
    before.current = null
  }, [at, scale, def, tallest])

  React.useEffect(() => {
    if (!playing) return
    if (at >= last) return setPlaying(false)
    const t = setTimeout(() => go(at + 1), holdFor(note))
    return () => clearTimeout(t)
  }, [playing, at, last, note, go])

  const jump = (n: number) => {
    setPlaying(false)
    go(n)
  }
  const toggle = () => {
    if (playing) return setPlaying(false)
    // from the end, start over; from anywhere else, the next step comes at once
    go(at >= last ? 0 : at + 1)
    setPlaying(true)
  }
  const name = at === 0 ? "原稿" : `第 ${at} 步 · ${step!.title}`

  return (
    <Lab title={def.title} hint={hint}>
      <div className="min-h-28 px-4 py-3" aria-live="polite" aria-atomic="true">
        <p className="text-small font-medium text-muted-foreground">
          <span className="tabular">{name}</span>
          <span className="font-normal text-faint-foreground">　共 {last} 步</span>
        </p>
        <p className="mt-1 text-reading">{note}</p>
      </div>
      <LabStage className="@container/stage">
        <Artboard width={def.width} minHeight={tallest} squint={squint} guides={guides} reading={reading} boardRef={board} onScale={setScale} label={`${def.title}，${name}`}>
          {def.render(versions[at])}
        </Artboard>
        {tallest === undefined && (
          <div ref={ghosts} aria-hidden inert className="invisible absolute h-0 overflow-hidden" style={{ width: def.width }}>
            {versions.map((v, i) => (
              <div key={i}>{def.render(v)}</div>
            ))}
          </div>
        )}
      </LabStage>
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <IconButton label="上一步" size="icon-sm" variant="secondary" disabled={at === 0} onClick={() => jump(at - 1)}>
          <ChevronLeft />
        </IconButton>
        <Button variant="primary" size="sm" onClick={toggle} className="min-w-20">
          {playing ? <Pause /> : <Play />}
          {playing ? "暂停" : at >= last ? "重播" : "播放"}
        </Button>
        <IconButton label="下一步" size="icon-sm" variant="secondary" disabled={at === last} onClick={() => jump(at + 1)}>
          <ChevronRight />
        </IconButton>
        <input
          type="range"
          className="lab-range mx-2 min-w-32 flex-1"
          aria-label="第几步"
          aria-valuetext={name}
          min={0}
          max={last}
          step={1}
          value={at}
          onChange={(e) => jump(Number(e.target.value))}
          style={{ "--fill": `${(at / last) * 100}%` } as React.CSSProperties}
        />
        <SquintButton on={squint} onChange={setSquint} />
      </div>
      {(show.length > 0 || extra) && (
        <Readings reading={reading} before={first} original={at === 0} show={show}>
          {extra && <Readout label={extra.label} value={extra.read(versions[at])} sub={at === 0 ? "原稿" : `原稿 ${extra.read(versions[0])}`} />}
        </Readings>
      )}
    </Lab>
  )
}

/** The squint test: blur the picture and see what still stands out. Every sample in the course has one. */
export function SquintButton({ on, onChange }: { on: boolean; onChange: (on: boolean) => void }) {
  return (
    <Button variant="ghost" size="sm" aria-pressed={on} onClick={() => onChange(!on)}>
      {on ? <EyeOff /> : <Eye />}
      {on ? "睁开眼" : "眯眼看"}
    </Button>
  )
}
