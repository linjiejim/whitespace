import * as React from "react"

/*
 * The voice-over of a redesign: one clip per caption, spoken by MiniMax (scripts/voice/build.py). A clip's file name is
 * worked out from the voice and the words it says, so a caption that changes has no clip until it is recorded again
 * (src/tests/voice.test.tsx), and the page can never say something other than what it shows.
 */

/** The voice every clip is recorded in: the one the lesson films of the series use. */
export const VOICE = "Chinese (Mandarin)_Sincere_Adult"

/** The clip that says these words. */
export function clipName(said: string) {
  let h = 0x811c9dc5
  for (const c of `${VOICE}\n${said}`) h = Math.imul(h ^ c.codePointAt(0)!, 0x01000193)
  return `${(h >>> 0).toString(16).padStart(8, "0")}.mp3`
}
const clipUrl = (said: string) => `${import.meta.env.BASE_URL}voice/${clipName(said)}`

/** Silence after a line before the next step moves. */
const AFTER_LINE = 450

// One element for the whole page: browsers let an element that was once started by a click go on to the next line
// by itself, and two players can never talk at the same time.
let audio: HTMLAudioElement | null = null
let ahead: HTMLAudioElement | null = null
let holder: (() => void) | null = null

/**
 * Says a line, going on from where it was held. `done` comes a moment after its last word, `failed` when there is no
 * sound to be had, `taken` when another player starts talking. Returns how to hold it.
 */
export function speak(said: string, { done, failed, taken }: { done: () => void; failed: () => void; taken: () => void }) {
  if (holder && holder !== taken) holder()
  holder = taken
  const a = (audio ??= new Audio())
  let pause: ReturnType<typeof setTimeout> | undefined
  const over = () => {
    pause = setTimeout(done, AFTER_LINE)
  }
  a.addEventListener("ended", over)
  a.addEventListener("error", failed)
  if (a.getAttribute("src") !== clipUrl(said)) a.src = clipUrl(said)
  if (a.ended) over()
  else {
    // held before it began is not a failure
    const started = a.play() as Promise<void> | undefined
    if (started) started.catch((e: Error) => e.name !== "AbortError" && failed())
    else failed()
  }
  return () => {
    clearTimeout(pause)
    a.removeEventListener("ended", over)
    a.removeEventListener("error", failed)
    // another player has started talking: the element is its own now
    if (holder !== taken) return
    holder = null
    a.pause()
  }
}

/** The next time this player (its `taken`) says a line, it starts from the first word. Leaves another player's line alone. */
export function rewind(taken: () => void) {
  if (audio?.getAttribute("src") && (!holder || holder === taken)) audio.currentTime = 0
}

/** Fetches the clip after the one being said. */
export function prepare(said: string) {
  ahead ??= new Audio()
  if (ahead.getAttribute("src") === clipUrl(said)) return
  ahead.preload = "auto"
  ahead.src = clipUrl(said)
}

const MUTED = "whitespace:voice-muted"
const listeners = new Set<() => void>()
let muted: boolean | null = null
const isMuted = () => {
  if (muted !== null) return muted
  try {
    return (muted = localStorage.getItem(MUTED) === "1")
  } catch {
    return (muted = false)
  }
}

/** Muted or not: one setting for every player, remembered on this device. */
export function useMuted() {
  const value = React.useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    isMuted,
    () => false,
  )
  return [value, setMuted] as const
}

export function setMuted(on: boolean) {
  muted = on
  try {
    localStorage.setItem(MUTED, on ? "1" : "0")
  } catch {
    // private mode: for this page only
  }
  listeners.forEach((l) => l())
}
