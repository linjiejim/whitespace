import { INK, LINE, PAPER } from "./look"

/** Marks that may not start a line, and marks that may not end one (W3C clreq, 行首行尾禁则). */
export const NO_START = "、，。．；：！？）」』》〉】”’…·"
export const NO_END = "（「『《〈【“‘"

/** Marks drawn in the left half of their square, so the right half is air. */
const RIGHT_AIR = "、，。；：）」』》〉】”’！？"
/** Marks drawn in the right half: the left half is air. */
const LEFT_AIR = "（「『《〈【“‘"

export const PASSAGE = "老板说：「今天的豆腐（刚出锅的那板）卖完了，明天赶早。」我问：「几点算早？」他想了想，说：「天亮之前。」于是第二天，我摸黑出了门，到巷口一看，队已经排到了「永和米店」（就是有猫的那家），我只好排在最后。"

/** Index of every mark whose neighbour lets it give up half a square. */
export const squeezable = (text: string) => [...text].flatMap((c, i, all) => (RIGHT_AIR.includes(c) && all[i + 1] && (RIGHT_AIR + LEFT_AIR).includes(all[i + 1]) ? [i] : LEFT_AIR.includes(c) && all[i + 1] && LEFT_AIR.includes(all[i + 1]) ? [i] : []))

export type Setting = { width: number; size: number; breaks: "anywhere" | "strict"; squeeze: boolean }

/**
 * The passage, one span per character so each can be found again. The browser's own squeezing is turned off, so what
 * is on screen is what the switches say, in every browser. A squeezed pair loses half an em after its first mark.
 */
export function Passage({ s, text = PASSAGE }: { s: Setting; text?: string }) {
  const tight = new Set(s.squeeze ? squeezable(text) : [])
  return (
    <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24, width: s.width + 50, margin: "0 auto" }}>
      <p lang="zh-CN" style={{ margin: 0, width: s.width, fontSize: s.size, lineHeight: 1.9, color: INK, lineBreak: s.breaks, wordBreak: s.breaks === "anywhere" ? "break-all" : "normal", ...({ textSpacingTrim: "space-all" } as object) }}>
        {[...text].map((c, i) => (
          <span key={i} data-c={i} style={tight.has(i) ? { letterSpacing: "-0.5em" } : undefined}>{c}</span>
        ))}
      </p>
    </div>
  )
}

/** The passage as it is often typed: half-width marks, three kinds of quotes, dots for an ellipsis. */
export const TYPED = '老板说:"今天的豆腐(刚出锅的那板)卖完了,明天赶早."我问:“几点算早?”他想了想...说:\'天亮之前.\'于是第二天,我摸黑出了门.'
export const PROPER = "老板说：「今天的豆腐（刚出锅的那板）卖完了，明天赶早。」我问：「几点算早？」他想了想……说：「天亮之前。」于是第二天，我摸黑出了门。"

export type Letter = Setting & { text: string }
