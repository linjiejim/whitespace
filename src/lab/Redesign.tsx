import * as React from "react"
import { ChevronLeft, ChevronRight, Eye, EyeOff, Pause, Play, Volume2, VolumeX } from "lucide-react"
import { Button, Lab, LabContext, LabStage, Readout, prefersReducedMotion } from "jim-learn/kit/lab"
import { IconButton } from "jim-learn/kit/ui"
import { Artboard, type Guides } from "./Artboard"
import { slide, snapshot, type Snap } from "./flip"
import { readBoard, type Reading } from "./measure"
import { ALL_METRICS, Readings, type Metric } from "./Readings"
import { prepare, rewind, speak, useMuted } from "./voice"

/*
 * The course's signature piece: one sample, changed one step at a time. Each step is a small edit to the state the
 * step before left behind, with one line saying what changed and why; pieces slide from where they were to where
 * they are now, and the numbers underneath are measured off the page again. Played, a voice reads the line and the next
 * step waits for it; muted, or with no sound to be had, each step stays as long as its line takes to read.
 */

export type RedesignStep<S> = {
  /** Two to four characters naming the move: 亲密, 对齐. */
  title: string
  /** What changed and why, one or two short sentences. */
  note: string
  /** The words the voice says, where the note has something in it that can't be read aloud: a symbol, a name in code. */
  say?: string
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
  /** What the voice says for `baseNote`, as a step's `say`. */
  baseSay?: string
  steps: RedesignStep<S>[]
  render: (s: S) => React.ReactNode
}

/** Every redesign loaded so far. The voice script and its test read the captions from here. */
export const redesigns: RedesignDef<any>[] = []

/** Types a redesign's steps from its base, and lists it for the voice-over. */
export const defineRedesign = <S,>(def: RedesignDef<S>) => {
  redesigns.push(def)
  return def
}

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

/** What the voice says at each version, the original first. */
export const saidIn = <S,>(def: RedesignDef<S>) => [def.baseSay ?? def.baseNote, ...def.steps.map((s) => s.say ?? s.note)]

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
  const said = React.useMemo(() => saidIn(def), [def])
  const [muted, setMuted] = useMuted()
  /** A line whose clip would not play: it is shown for as long as it takes to read. */
  const [silent, setSilent] = React.useState<string | null>(null)
  /** Held in the middle of a line, which playing goes on with. */
  const [midway, setMidway] = React.useState(false)
  const voiced = !muted && silent !== said[at]

  const go = React.useCallback(
    (n: number) => {
      const next = Math.min(last, Math.max(0, n))
      if (board.current) before.current = snapshot(board.current)
      setAt(next)
    },
    [last],
  )

  const hold = React.useCallback(() => {
    setPlaying(false)
    setMidway(true)
  }, [])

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
    if (before.current && !prefersReducedMotion()) slide(el, before.current, scale, at > 0 ? def.steps[at - 1].focus : undefined)
    before.current = null
  }, [at, scale, def, tallest])

  React.useEffect(() => {
    if (!playing) return
    const next = () => (at >= last ? setPlaying(false) : go(at + 1))
    if (voiced) {
      const stop = speak(said[at], { done: next, failed: () => setSilent(said[at]), taken: hold })
      if (at < last) prepare(said[at + 1])
      return stop
    }
    if (at >= last) return setPlaying(false)
    const t = setTimeout(next, holdFor(note))
    return () => clearTimeout(t)
  }, [playing, at, last, note, go, voiced, said, hold])

  const jump = (n: number) => {
    setPlaying(false)
    setMidway(false)
    rewind(hold)
    go(n)
  }
  const ended = at >= last && !(midway && !muted)
  const toggle = () => {
    if (playing) return hold()
    // from the end, start over; from anywhere else the voice says the line on show, or without it the next step comes at once
    if (ended) go(0)
    else if (muted) go(at + 1)
    setMidway(false)
    setSilent(null)
    setPlaying(true)
  }
  const name = at === 0 ? "原稿" : `第 ${at} 步 · ${step!.title}`

  return (
    <Lab title={def.title} hint={hint}>
      {playing && voiced && <WhenOffScreen then={hold} />}
      {/* a screen reader keeps quiet while the voice reads the same line */}
      <div className="min-h-28 px-4 py-3" aria-live={playing && voiced ? "off" : "polite"} aria-atomic="true">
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
          {playing ? "暂停" : ended ? "重播" : "播放"}
        </Button>
        <IconButton label="下一步" size="icon-sm" variant="secondary" disabled={at === last} onClick={() => jump(at + 1)}>
          <ChevronRight />
        </IconButton>
        <IconButton label={muted ? "打开讲解声音" : "静音"} size="icon-sm" variant="ghost" onClick={() => setMuted(!muted)}>
          {muted ? <VolumeX /> : <Volume2 />}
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

/** Inside a Lab: calls `then` when it is scrolled away, so a voice doesn't go on with nothing to look at. */
function WhenOffScreen({ then }: { then: () => void }) {
  const { inView } = React.useContext(LabContext)
  React.useEffect(() => {
    if (!inView) then()
  }, [inView, then])
  return null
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
