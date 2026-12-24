import * as React from "react"
import { Check, Pause, Play, RotateCcw } from "lucide-react"
import { cn } from "jim-learn/kit/lib"
import { IconButton } from "jim-learn/kit/ui"
import { slide, snapshot, type Snap } from "@/lab/flip"
import { SignupCard, signupBad, signupSteps, type Signup } from "@/samples/signup"

/*
 * The home page's question. Two versions of one card, the same words in both, and a question mark between them.
 * Pressing it answers: the left card is changed six times, one thing at a time, until it is the right one.
 */

/** One short line per step, in the order of signupSteps. */
const SAYS = ["只改距离，先看出谁和谁一组。", "全都靠到同一条左边线。", "标题放大，别的退后。", "红色只留一处，其余黑和灰。", "两个按钮一套尺寸，分出主次。", "行距拉开，四周空出来。"]

const VERSIONS: Signup[] = signupSteps.reduce<Signup[]>(
  (all, step) => {
    const next = structuredClone(all[all.length - 1])
    step.change(next)
    return [...all, next]
  },
  [structuredClone(signupBad)],
)
const LAST = VERSIONS.length - 1

/** The width the card is designed at, and how long each step stays. */
const WIDTH = 380
const HOLD = 2600

const calm = () => typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** A card drawn at its own width and shrunk to the room there is, centred in the height of the tallest version. */
function Shown({ s, tallest, boardRef, onScale, label }: { s: Signup; tallest: number; boardRef?: React.Ref<HTMLDivElement>; onScale?: (scale: number) => void; label: string }) {
  const frame = React.useRef<HTMLDivElement>(null)
  const [scale, setScale] = React.useState(1)
  React.useLayoutEffect(() => {
    const el = frame.current
    if (!el) return
    const fit = () => {
      const next = Math.min(1, el.clientWidth / WIDTH) || 1
      setScale(next)
      onScale?.(next)
    }
    fit()
    if (typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [onScale])
  return (
    <div ref={frame} role="img" aria-label={label} className="w-full contain-inline-size">
      <div className="mx-auto flex flex-col justify-center" style={{ width: WIDTH, minHeight: tallest, zoom: scale, colorScheme: "light" }}>
        <div ref={boardRef}>
          <SignupCard s={s} />
        </div>
      </div>
    </div>
  )
}

export function BeforeAfter() {
  const [at, setAt] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)
  /** The furthest step seen: its name, and those before it, stay readable. */
  const [reach, setReach] = React.useState(0)
  /** The last step has had its time, so the middle says what it all came to. */
  const [closing, setClosing] = React.useState(false)
  const [tallest, setTallest] = React.useState(0)
  const board = React.useRef<HTMLDivElement>(null)
  const ghosts = React.useRef<HTMLDivElement>(null)
  const before = React.useRef<Map<string, Snap> | null>(null)
  const scale = React.useRef(1)
  const setScale = React.useCallback((v: number) => void (scale.current = v), [])
  const control = React.useRef<HTMLButtonElement>(null)
  const asked = at > 0
  const done = at === LAST

  const go = React.useCallback((n: number) => {
    // the question itself moves the cards on a phone, so the first step isn't slid from there
    if (board.current) before.current = snapshot(board.current)
    setAt(n)
    setReach((r) => Math.max(r, n))
    setClosing(false)
  }, [])

  React.useLayoutEffect(() => {
    if (ghosts.current) setTallest(Math.ceil(Math.max(0, ...[...ghosts.current.children].map((c) => (c as HTMLElement).offsetHeight))))
  }, [])

  React.useLayoutEffect(() => {
    const el = board.current
    if (el && before.current && !calm()) {
      el.getAnimations?.({ subtree: true }).forEach((a) => a.cancel())
      slide(el, before.current, scale.current)
    }
    before.current = null
  }, [at])

  React.useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => {
      if (at < LAST) return go(at + 1)
      setPlaying(false)
      setClosing(true)
    }, HOLD)
    return () => clearTimeout(t)
  }, [playing, at, go])

  // on from here; from the end, over again
  const run = () => {
    go(done ? 1 : at + 1)
    setPlaying(true)
  }
  // the question goes away once it is pressed: whoever pressed it is handed the pause button
  React.useEffect(() => {
    if (asked && document.activeElement === document.body) control.current?.focus({ preventScroll: true })
  }, [asked])
  const jump = (n: number) => {
    setPlaying(false)
    go(n)
  }

  return (
    <div className="@container w-full">
      <div className={cn("relative grid items-center gap-x-3", asked ? "grid-cols-1 gap-y-5" : "grid-cols-2", "@3xl:grid-cols-[minmax(0,1fr)_13rem_minmax(0,1fr)] @3xl:gap-x-6")}>
        <figure className={cn("min-w-0", asked && "@max-3xl:order-2 @max-3xl:mx-auto @max-3xl:w-full @max-3xl:max-w-sm")}>
          <Shown s={VERSIONS[at]} tallest={tallest} boardRef={board} onScale={setScale} label={at === 0 ? "改之前的报名卡片：八种字号，十一种颜色，挤在一起" : done ? "改完六步的报名卡片" : `改到第 ${at} 步的报名卡片`} />
          <figcaption className="mt-3 text-center text-small text-muted-foreground">{at === 0 ? "改之前" : done ? "改之后" : "正在改"}</figcaption>
        </figure>

        <div className={cn("flex flex-col items-center text-center", asked ? "@max-3xl:order-1 @max-3xl:min-h-32" : "@max-3xl:absolute @max-3xl:left-1/2 @max-3xl:top-[calc(50%-1rem)] @max-3xl:z-(--z-sticky) @max-3xl:-translate-1/2")}>
          <div className="relative flex w-full justify-center">
            {/* the arrow runs behind the button, from one card to the other */}
            <svg aria-hidden viewBox="0 0 208 16" className="absolute inset-x-0 top-1/2 hidden h-4 w-full -translate-y-1/2 text-input @3xl:block">
              <path d="M2 8H202M195 2l7 6-7 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {asked ? (
              <span aria-hidden className="tabular relative grid size-16 place-items-center rounded-full border bg-background text-title-lg font-semibold ring-8 ring-background">
                <svg viewBox="0 0 64 64" className="absolute -inset-px -rotate-90 text-primary">
                  <circle cx="32" cy="32" r="31" fill="none" stroke="currentColor" strokeWidth="2" pathLength={LAST} strokeDasharray={`${at} ${LAST}`} className="transition-[stroke-dasharray] duration-(--duration-slow)" />
                </svg>
                {closing ? <Check className="size-6" /> : at}
              </span>
            ) : (
              <button
                type="button"
                onClick={run}
                aria-label="看看中间发生了什么"
                className="relative grid size-16 cursor-pointer place-items-center rounded-full bg-primary text-title-lg font-semibold text-primary-foreground ring-8 ring-background transition-colors duration-(--duration-fast) hover:bg-primary-hover @max-3xl:size-12 @max-3xl:text-title @max-3xl:ring-4"
              >
                ?
              </button>
            )}
          </div>
          <div aria-live="polite" className={cn("mt-4 min-h-22", !asked && "@max-3xl:hidden")}>
            {at === 0 ? (
              <p className="text-body text-muted-foreground">中间发生了什么？</p>
            ) : closing ? (
              <>
                <p className="text-title font-semibold">六步，每次只动一样</p>
                <p className="mt-1 text-body text-muted-foreground">和右边那张一模一样了。</p>
              </>
            ) : (
              <>
                <p className="text-title font-semibold">{signupSteps[at - 1].title}</p>
                <p className="mt-1 text-body text-muted-foreground">{SAYS[at - 1]}</p>
              </>
            )}
          </div>
        </div>

        <figure className={cn("min-w-0", asked && "@max-3xl:hidden")}>
          <Shown s={VERSIONS[LAST]} tallest={tallest} label="改之后的同一张卡片：三种字号，四种颜色，一眼看清" />
          <figcaption className="mt-3 text-center text-small text-muted-foreground">改之后</figcaption>
        </figure>
      </div>

      {!asked && <p className="mt-4 text-center text-body text-muted-foreground @3xl:hidden">中间发生了什么？点问号看看。</p>}

      {/* six blanks that fill in as the answer goes on; a filled one can be pressed to go back to it */}
      <ol aria-label="六步" className="mt-6 flex flex-wrap items-center justify-center gap-x-1 gap-y-1">
        {signupSteps.map((step, i) => {
          const n = i + 1
          const known = reach >= n
          return (
            <li key={step.title}>
              <button
                type="button"
                disabled={!known}
                aria-current={at === n && !closing ? "step" : undefined}
                aria-label={known ? `第 ${n} 步，${step.title}` : `第 ${n} 步，还没揭开`}
                onClick={() => jump(n)}
                className={cn("h-(--control-sm) min-w-11 rounded-md px-2 text-small transition-colors duration-(--duration-fast) enabled:cursor-pointer enabled:hover:bg-accent", known ? (at === n && !closing ? "font-medium text-foreground" : "text-muted-foreground") : "text-faint-foreground")}
              >
                {known ? step.title : "?"}
              </button>
            </li>
          )
        })}
        {asked && (
          <li>
            <IconButton ref={control} label={playing ? "暂停" : done ? "再看一遍" : "接着看"} size="icon-sm" onClick={playing ? () => setPlaying(false) : run}>
              {playing ? <Pause /> : done ? <RotateCcw /> : <Play />}
            </IconButton>
          </li>
        )}
      </ol>

      {tallest === 0 && (
        <div ref={ghosts} aria-hidden inert className="invisible absolute h-0 overflow-hidden" style={{ width: WIDTH }}>
          {[VERSIONS[0], VERSIONS[LAST]].map((v, i) => (
            <div key={i}>
              <SignupCard s={v} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
