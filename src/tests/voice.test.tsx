/**
 * The voice-over of the redesigns: every caption has the clip that says it (record with `npm run voice`), and the
 * player waits for the voice, goes on without it, and never talks when it should not.
 */
import fs from "node:fs"
import path from "node:path"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { TooltipProvider } from "jim-learn/kit/ui"
import { Redesign, defineRedesign, redesigns, saidIn } from "@/lab/Redesign"
import { clipName, setMuted } from "@/lab/voice"

const loaded = import.meta.glob("/src/widgets/**/*.tsx", { eager: true })
const lines = redesigns.flatMap((def) => saidIn(def).map((said) => ({ title: def.title, said })))

describe("clips", () => {
  it("reads every redesign of the course", () => {
    expect(Object.keys(loaded).length).toBeGreaterThan(40)
    expect(redesigns.length).toBeGreaterThan(40)
  })

  it("has one clip for every line and no others", () => {
    const wanted = new Map(lines.map((l) => [clipName(l.said), `${l.title}: ${l.said}`]))
    expect(wanted.size, "two lines share a file name").toBe(new Set(lines.map((l) => l.said)).size)
    const have = fs.readdirSync(path.resolve(import.meta.dirname, "../../public/voice"))
    expect([...wanted].filter(([f]) => !have.includes(f)).map(([, l]) => l), "not recorded yet: npm run voice").toEqual([])
    expect(have.filter((f) => !wanted.has(f)), "nothing says these any more: npm run voice").toEqual([])
  })

  it("says nothing that can't be read aloud", () => {
    // a symbol, a name in code, a long number, punctuation standing for itself: give the step a `say`
    const odd = /[⋯→×≈=#_{}<>/\\]|--|\d,\d|\d{5,}|「[，。：；、！？]+」|\b[a-z]+-[a-z]+\b|\d[a-zA-Z]/
    expect(lines.filter((l) => odd.test(l.said))).toEqual([])
  })
})

/** Stands in for the page's one <audio>: plays when asked, ends when told. */
class FakeAudio extends EventTarget {
  static all: FakeAudio[] = []
  static broken = false
  attrs = new Map<string, string>()
  paused = true
  ended = false
  preload = ""
  time = 0
  constructor() {
    super()
    FakeAudio.all.push(this)
  }
  get src() {
    return this.attrs.get("src") ?? ""
  }
  set src(v: string) {
    this.attrs.set("src", v)
    this.time = 0
    this.ended = false
    this.paused = true
  }
  getAttribute(k: string) {
    return this.attrs.get(k) ?? null
  }
  get currentTime() {
    return this.time
  }
  set currentTime(v: number) {
    this.time = v
    this.ended = false
  }
  play() {
    if (FakeAudio.broken) return Promise.reject(new DOMException("", "NotSupportedError"))
    this.paused = false
    return Promise.resolve()
  }
  pause() {
    this.paused = true
  }
  finish() {
    this.ended = true
    this.paused = true
    this.dispatchEvent(new Event("ended"))
  }
}

const three = (title: string) =>
  defineRedesign<{ n: number }>({
    title,
    width: 200,
    base: { n: 0 },
    baseNote: `${title}原稿`,
    baseSay: `${title}念原稿`,
    steps: [1, 2].map((n) => ({ title: `第${n}`, note: `${title}改${n}`, change: (s) => void (s.n = n) })),
    render: (s) => <p data-k="n">{s.n}</p>,
  })
// made after `lines` was read: they have no clips and need none
const A = three("甲")
const B = three("乙")

const talking = () => FakeAudio.all.find((a) => !a.paused)
const says = (said: string) => expect(talking()?.src).toBe(`/voice/${clipName(said)}`)
const press = (name: string, n = 0) => act(async () => void fireEvent.click(screen.getAllByRole("button", { name })[n]))
const finish = () =>
  act(async () => {
    talking()!.finish()
    await vi.advanceTimersByTimeAsync(500)
  })
const show = (...defs: (typeof A)[]) =>
  render(
    <TooltipProvider>
      {defs.map((d) => (
        <Redesign key={d.title} def={d} />
      ))}
    </TooltipProvider>,
  )

describe("player", () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal("Audio", FakeAudio)
    FakeAudio.broken = false
    setMuted(false)
  })
  afterEach(() => {
    cleanup()
    vi.useRealTimers()
    vi.unstubAllGlobals()
    localStorage.clear()
  })

  it("reads each line, the original first, and moves on when it is over", async () => {
    show(A)
    await press("播放")
    says("甲念原稿")
    await act(() => vi.advanceTimersByTimeAsync(20_000))
    says("甲念原稿")
    await finish()
    says("甲改1")
    expect(screen.getByText("甲改1")).toBeTruthy()
    await finish()
    says("甲改2")
    await finish()
    expect(talking()).toBeUndefined()
    expect(screen.getByRole("button", { name: "重播" })).toBeTruthy()
  })

  it("goes on from the middle of a line it was held in, the last one too", async () => {
    show(A)
    await press("播放")
    await finish()
    await finish()
    talking()!.time = 1.5
    await press("暂停")
    expect(talking()).toBeUndefined()
    await press("播放")
    says("甲改2")
    expect(talking()!.time).toBe(1.5)
  })

  it("is quiet when stepped by hand, and says a line from its start after that", async () => {
    show(A)
    await press("播放")
    talking()!.time = 1.5
    await press("下一步")
    expect(talking()).toBeUndefined()
    await press("上一步")
    await press("播放")
    says("甲念原稿")
    expect(talking()!.time).toBe(0)
  })

  it("muted, steps by reading time, and remembers", async () => {
    show(A)
    await press("静音")
    expect(localStorage.getItem("whitespace:voice-muted")).toBe("1")
    await press("播放")
    expect(talking()).toBeUndefined()
    expect(screen.getByText("甲改1")).toBeTruthy()
    await act(() => vi.advanceTimersByTimeAsync(2700))
    expect(screen.getByText("甲改2")).toBeTruthy()
  })

  it("muted in the middle of a line, goes on without the voice", async () => {
    show(A)
    await press("播放")
    await press("静音")
    expect(talking()).toBeUndefined()
    await act(() => vi.advanceTimersByTimeAsync(2700))
    expect(screen.getByText("甲改1")).toBeTruthy()
    await press("打开讲解声音")
    says("甲改1")
  })

  it("steps by reading time when there is no sound to be had", async () => {
    FakeAudio.broken = true
    show(A)
    await press("播放")
    await act(() => vi.advanceTimersByTimeAsync(2700))
    expect(screen.getByText("甲改1")).toBeTruthy()
    await act(() => vi.advanceTimersByTimeAsync(2700))
    expect(screen.getByText("甲改2")).toBeTruthy()
    FakeAudio.broken = false
    await press("重播")
    says("甲念原稿")
  })

  it("lets one player talk at a time, and stops with its page", async () => {
    const { unmount } = show(A, B)
    await press("播放")
    says("甲念原稿")
    await press("播放")
    says("乙念原稿")
    expect(screen.getAllByRole("button", { name: "暂停" })).toHaveLength(1)
    talking()!.time = 1.5
    await press("下一步")
    expect(talking()!.time, "stepping one player leaves the other's line alone").toBe(1.5)
    unmount()
    expect(talking()).toBeUndefined()
  })
})
