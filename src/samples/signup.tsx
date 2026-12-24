import { GLIDE, Stack, T, type TextLook } from "./parts"

/** A sign-up card for a weekend workshop: the course's first sample. */

export type SignupKey = "tag" | "title" | "desc" | "l1" | "v1" | "l2" | "v2" | "l3" | "v3" | "book" | "save" | "hint"

export type Signup = {
  card: { bg: string; border: string; pad: number; center: boolean }
  /** Between the eight rows, top to bottom. */
  gaps: number[]
  /** Width of the label column; 0 lets labels and values run on. */
  labelCol: number
  buttonGap: number
  look: Record<SignupKey, TextLook>
}

export const signupBad: Signup = {
  card: { bg: "#FFF6DB", border: "#E8A33D", pad: 18, center: true },
  gaps: [9, 14, 17, 6, 11, 19, 12],
  labelCol: 0,
  buttonGap: 14,
  look: {
    tag: { size: 17, color: "#FFFFFF", bg: "#F06595", pad: [2, 10] },
    title: { size: 20, weight: 700, color: "#D6336C" },
    desc: { size: 15, color: "#8D99AE", lh: 1.3 },
    l1: { size: 14, weight: 700, color: "#1C7ED6" },
    v1: { size: 16, color: "#2F9E44" },
    l2: { size: 14, weight: 700, color: "#1C7ED6" },
    v2: { size: 16, color: "#2F9E44" },
    l3: { size: 14, weight: 700, color: "#1C7ED6" },
    v3: { size: 18, weight: 700, color: "#E8590C" },
    book: { size: 13, color: "#FFFFFF", bg: "#51CF66", pad: [4, 10], border: "#51CF66" },
    save: { size: 18, weight: 700, color: "#FFFFFF", bg: "#FF922B", pad: [8, 22], radius: 18, border: "#FF922B" },
    hint: { size: 12, color: "#E03131" },
  },
}

const ROWS = [
  ["l1", "时间", "v1", "3 月 13–14 日，9:30–17:00"],
  ["l2", "地点", "v2", "城西创意园 5 号楼 2 层"],
  ["l3", "费用", "v3", "680 元 / 人"],
] as const

export function SignupCard({ s }: { s: Signup }) {
  const L = s.look
  return (
    <div data-fill="" style={{ background: s.card.bg, border: `1px solid ${s.card.border}`, borderRadius: 12, padding: s.card.pad, textAlign: s.card.center ? "center" : "left", transition: GLIDE }}>
      <Stack gaps={s.gaps} align={s.card.center ? "center" : "flex-start"}>
        <T k="tag" s={L.tag}>仅剩 6 个名额</T>
        <T k="title" s={L.title}>周末木工工作坊</T>
        <T k="desc" s={L.desc}>两天时间，从选料、开榫到打磨上油，做一张能带回家的小方凳。工具和木料都由工作坊准备，不需要任何基础。</T>
        {ROWS.map(([lk, label, vk, value]) => (
          <div key={lk} style={{ display: "flex", alignItems: "baseline", gap: s.labelCol ? 0 : 8 }}>
            <T k={lk} s={L[lk]} style={{ width: s.labelCol || undefined, flexShrink: 0, whiteSpace: "nowrap" }}>{label}</T>
            <T k={vk} s={L[vk]}>{value}</T>
          </div>
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: s.buttonGap }}>
          <T k="book" s={L.book} style={{ whiteSpace: "nowrap" }}>报名</T>
          <T k="save" s={L.save} style={{ whiteSpace: "nowrap" }}>收藏</T>
        </div>
        <T k="hint" s={L.hint}>报名后 24 小时内可以免费取消</T>
      </Stack>
    </div>
  )
}

/* ---------- the six moves ---------- */

export const INK = "#1A1A1A"
export const GREY = "#666666"

export const signupMoves = {
  group(s: Signup) {
    s.gaps = [8, 8, 24, 8, 8, 24, 8]
  },
  align(s: Signup) {
    s.card.center = false
    s.labelCol = 48
  },
  scale(s: Signup) {
    const set = (k: SignupKey, size: number, weight: number) => Object.assign(s.look[k], { size, weight })
    set("title", 26, 600)
    set("desc", 15, 400)
    for (const k of ["tag", "l1", "l2", "l3", "hint"] as const) set(k, 13, 400)
    for (const k of ["v1", "v2", "v3", "book", "save"] as const) set(k, 15, 400)
  },
  colour(s: Signup) {
    s.card.bg = "#FFFFFF"
    s.card.border = "#E3E3E3"
    const set = (k: SignupKey, color: string) => {
      s.look[k].color = color
    }
    set("tag", "#B42318")
    delete s.look.tag.bg
    delete s.look.tag.pad
    for (const k of ["title", "desc", "v1", "v2", "v3"] as const) set(k, INK)
    for (const k of ["l1", "l2", "l3", "hint"] as const) set(k, GREY)
    Object.assign(s.look.book, { color: "#FFFFFF", bg: INK, border: INK })
    Object.assign(s.look.save, { color: INK, bg: "#FFFFFF", border: "#C9C9C9" })
  },
  repeat(s: Signup) {
    for (const k of ["book", "save"] as const) Object.assign(s.look[k], { pad: [9, 20], radius: 8 })
    s.buttonGap = 8
  },
  /** 报名 filled, 收藏 outlined, one size and shape, in whichever palette is on. */
  rank(s: Signup) {
    signupMoves.repeat(s)
    for (const k of ["book", "save"] as const) Object.assign(s.look[k], { size: 15, weight: 400 })
    if (s.look.save.bg !== "#FFFFFF") Object.assign(s.look.save, { bg: "#FFFFFF", color: "#B45309", border: "#FF922B" })
  },
  breathe(s: Signup) {
    s.look.desc.lh = 1.7
    s.card.pad = 32
  },
}

/** The six moves in the order the first lesson and the home page make them. */
export const signupSteps: { title: string; change: (s: Signup) => void }[] = [
  { title: "亲密", change: signupMoves.group },
  { title: "对齐", change: signupMoves.align },
  { title: "对比", change: signupMoves.scale },
  { title: "颜色", change: signupMoves.colour },
  { title: "重复", change: signupMoves.repeat },
  { title: "留白", change: signupMoves.breathe },
]
