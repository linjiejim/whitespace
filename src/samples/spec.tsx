import { Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER } from "./look"

/** A product paragraph with Latin words and numbers in it: Chinese and Latin runs, kept apart so each can be set. */
export type Mixed = {
  /** Between Chinese and Latin, in em. */
  gap: number
  /** Latin size against the Chinese, %. */
  scale: number
  face: "same" | "serif" | "sans"
  text: "raw" | "clean"
  size: number
}

export const mixedBad: Mixed = { gap: 0, scale: 100, face: "serif", text: "raw", size: 16 }

const RUNS = {
  raw: ["新款耳机支持ANC主动降噪,续航30h,充电10min可听3h.重量只有4.8g,戴着跑步也不会掉.用iPhone或Android手机都能连,最多同时连2台."],
  clean: ["新款耳机支持 ANC 主动降噪，续航 30 小时，充电 10 分钟可听 3 小时。重量只有 4.8 g，戴着跑步也不会掉。用 iPhone 或 Android 手机都能连，最多同时连 2 台。"],
}

const FACES = {
  same: undefined,
  serif: 'Georgia, "Times New Roman", serif',
  sans: '"Inter Variable", Inter, "Helvetica Neue", Arial, sans-serif',
}

/** Latin letters, digits and what belongs to them, as one run; a space inside a run stays with it. */
const split = (text: string) => text.replace(/([\u4e00-\u9fff，。]) | (?=[\u4e00-\u9fff])/g, "$1").split(/([A-Za-z0-9][A-Za-z0-9. ]*[A-Za-z0-9]|[A-Za-z0-9])/)

export function MixedText({ s, text }: { s: Mixed; text?: string }) {
  const parts = split(text ?? RUNS[s.text][0])
  return (
    <p lang="zh-CN" style={{ margin: 0, fontSize: s.size, lineHeight: 1.85, color: INK, fontFamily: '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', ...({ textAutospace: "no-autospace" } as object) }}>
      {parts.map((p, i) => {
        // the gap trails what comes before it, so a run that starts a line starts at the edge; no gap next to full-width marks
        const han = (c?: string) => !!c && /[\u4e00-\u9fff]/.test(c)
        if (i % 2) return <span key={i} style={{ marginRight: han(parts[i + 1]?.[0]) ? `${s.gap}em` : 0, fontSize: `${s.scale}%`, fontFamily: FACES[s.face] }}>{p}</span>
        const last = p.at(-1)
        if (!han(last) || !parts[i + 1]) return p
        return [p.slice(0, -1), <span key={i} style={{ letterSpacing: `${s.gap}em` }}>{last}</span>]
      })}
    </p>
  )
}

export function MixedCard({ s }: { s: Mixed }) {
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24 }}>
      <Stack gaps={8}>
        <T s={{ size: 13, color: GREY }}>产品说明</T>
        <MixedText s={s} />
      </Stack>
    </div>
  )
}

/** One big pair, to see the height difference. */
export function BigPair({ s }: { s: Mixed }) {
  return (
    <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, marginBottom: 14, padding: "2px 24px 8px" }}>
      <MixedText s={{ ...s, size: 44 }} text="重 4.8 g 用 iPhone 连" />
    </div>
  )
}
