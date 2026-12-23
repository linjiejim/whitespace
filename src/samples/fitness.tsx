import { toOklch } from "@/lab/color-math"
import { GLIDE, Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, RED, TINT, meta, title } from "./look"

/** A swimming log. Colour starts out on everything, so it says nothing. */
export type Swim = { title: string; date: string; icon: [string, string, string]; iconInk: string; card: [string, string, string]; value: string; link: string; warn: string; warnBg: string; btn: string; btn2: "solid" | "line"; btn2Bg: string; bar: string; barOther: string }

export const ACCENT = "#0E6E8C"

export const swimBad: Swim = {
  title: "#6741D9",
  date: "#E8590C",
  icon: ["#F03E3E", "#F59F00", "#37B24D"],
  iconInk: PAPER,
  card: ["#FFF0F0", "#FFF6E0", "#E9F9EC"],
  value: "#1C7ED6",
  link: "#AE3EC9",
  warn: "#E8590C",
  warnBg: "#FFF0E3",
  btn: "#F06595",
  btn2: "solid",
  btn2Bg: "#15AABF",
  bar: "#37B24D",
  barOther: "#FAB005",
}

const STATS = [["趟", "游了", "42 趟"], ["时", "用时", "51 分"], ["休", "歇了", "6 次"]]
const WEEK = [18, 0, 30, 24, 0, 42, 0]

export function SwimPage({ s }: { s: Swim }) {
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24 }}>
      <Stack gaps={[2, 16, 16, 16, 18]}>
        <T k="title" s={{ ...title(22), color: s.title }}>周六，自由泳</T>
        <T k="date" s={{ ...meta(13), color: s.date }}>城北游泳馆，水温 27 度</T>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {STATS.map(([mark, name, v], i) => (
            <div key={i} data-fill="" style={{ background: s.card[i], borderRadius: 10, padding: 12, transition: GLIDE }}>
              <T k={`ic${i}`} s={{ size: 12, weight: 500, color: s.iconInk, bg: s.icon[i], pad: [1, 6], radius: 4 }} style={{ display: "inline-block", transition: GLIDE }}>{mark}</T>
              <T s={meta(13)} style={{ marginTop: 6 }}>{name}</T>
              <T k={`v${i}`} s={{ size: 18, weight: 600, color: s.value }}>{v}</T>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 60 }}>
          {WEEK.map((h, i) => <div key={i} data-fill="" style={{ flex: 1, height: Math.max(3, h * 1.4), background: i === 5 ? s.bar : s.barOther, borderRadius: 3, transition: GLIDE }} />)}
        </div>
        <div data-k="warn" data-fill="" style={{ background: s.warnBg, borderRadius: 8, padding: "10px 12px", display: "flex", justifyContent: "space-between", gap: 10, transition: GLIDE }}>
          <T s={{ size: 14, color: s.warn }}>月卡还剩 1 次</T>
          <T k="link" s={{ size: 14, weight: 500, color: s.link }}>续卡</T>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <T k="btn" s={{ size: 15, weight: 500, color: PAPER, bg: s.btn, border: s.btn, pad: [8, 18], radius: 8 }}>约下一次</T>
          <T k="btn2" s={s.btn2 === "solid" ? { size: 15, weight: 500, color: PAPER, bg: s.btn2Bg, border: s.btn2Bg, pad: [8, 18], radius: 8 } : { size: 15, weight: 500, color: INK, bg: PAPER, border: "#C9C9C9", pad: [8, 18], radius: 8 }}>改记录</T>
        </div>
      </Stack>
    </div>
  )
}

export const swimMoves = {
  grey(s: Swim) {
    Object.assign(s, { title: INK, date: GREY, value: INK, icon: ["#E6E6E4", "#E6E6E4", "#E6E6E4"], iconInk: INK, card: [TINT, TINT, TINT], bar: "#8C8C8C", barOther: "#D9D9D9" })
  },
  accent(s: Swim) {
    Object.assign(s, { btn: ACCENT, btn2: "line", link: ACCENT })
  },
  status(s: Swim) {
    Object.assign(s, { warn: "#8A5300", warnBg: "#FDF3DC" })
  },
  bar(s: Swim) {
    Object.assign(s, { bar: ACCENT })
  },
}

/** Where the accent goes, by kind: the parts one can press, and the parts one can't. */
export function swimWith(v: { press: boolean; titles: boolean; icons: boolean; cards: boolean; hue: string }): Swim {
  const s = structuredClone(swimBad)
  swimMoves.grey(s)
  swimMoves.status(s)
  Object.assign(s, { btn: v.press ? v.hue : INK, btn2: "line", link: v.press ? v.hue : INK, bar: "#8C8C8C" })
  if (v.titles) Object.assign(s, { title: v.hue, value: v.hue })
  if (v.icons) Object.assign(s, { icon: [v.hue, v.hue, v.hue], iconInk: PAPER, bar: v.hue })
  if (v.cards) s.card = [`${v.hue}1F`, `${v.hue}1F`, `${v.hue}1F`]
  return s
}

export const HUES = [
  { value: ACCENT, label: "湖蓝" },
  { value: "#6741D9", label: "紫" },
  { value: RED, label: "红" },
]

/** Colours with a hue to them, greys left out. */
export const hued = (s: Swim) => new Set([s.title, s.date, ...s.icon, ...s.card, s.value, s.link, s.warn, s.warnBg, s.btn, ...(s.btn2 === "solid" ? [s.btn2Bg] : []), s.bar, s.barOther].filter((c) => toOklch(c).c > 0.012)).size
