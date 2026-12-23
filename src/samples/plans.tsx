import { GLIDE, Stack, T, type TextLook } from "./parts"
import { BLUE, GREY, INK, LINE, PAPER, TINT, meta, outline, solid, title } from "./look"

/** Three course cards side by side; each part of each card has its own look until it doesn't. */
type Part = { title: TextLook; note: TextLook; btn: TextLook; mark: { bg: string; radius: number; size: number }; box: { bg: string; border: string; radius: number; pad: number; center: boolean } }
export type Plans = { cards: [Part, Part, Part]; label: [string, string, string] }

const COPY = [
  { name: "素描入门", note: "八次课，从握笔讲到明暗", mark: "描" },
  { name: "水彩风景", note: "六次课，每次画完一张", mark: "彩" },
  { name: "版画工作坊", note: "两个周末，自带围裙", mark: "版" },
]

export const plansBad: Plans = {
  cards: [
    { title: { size: 17, weight: 700, color: INK }, note: { size: 13, color: GREY }, btn: { size: 14, color: "#FFFFFF", bg: BLUE, pad: [7, 16], radius: 4, border: BLUE }, mark: { bg: "#DCE6FB", radius: 0, size: 44 }, box: { bg: PAPER, border: LINE, radius: 4, pad: 18, center: false } },
    { title: { size: 20, weight: 400, color: BLUE }, note: { size: 14, color: INK }, btn: { size: 13, color: BLUE, bg: PAPER, pad: [5, 12], radius: 20, border: BLUE }, mark: { bg: "#FBE3D6", radius: 30, size: 36 }, box: { bg: TINT, border: TINT, radius: 16, pad: 22, center: true } },
    { title: { size: 16, weight: 600, color: INK }, note: { size: 12, color: "#8A5A00" }, btn: { size: 15, color: "#FFFFFF", bg: "#1A7F37", pad: [10, 20], radius: 0, border: "#1A7F37" }, mark: { bg: "#DDEFE0", radius: 10, size: 52 }, box: { bg: PAPER, border: "#B9B9B9", radius: 8, pad: 16, center: false } },
  ],
  label: ["立即报名", "报个名", "预约"],
}

const each = (s: Plans, f: (c: Part, i: number) => void) => s.cards.forEach(f)

export const plansMoves = {
  titles: (s: Plans) => each(s, (c) => { c.title = title(18); c.note = meta(13) }),
  marks: (s: Plans) => each(s, (c) => { c.mark = { ...c.mark, radius: 8, size: 44 } }),
  buttons: (s: Plans) => { each(s, (c) => { c.btn = outline() }); s.label = ["报名", "报名", "报名"] },
  boxes: (s: Plans) => each(s, (c) => { c.box = { bg: PAPER, border: LINE, radius: 12, pad: 20, center: false } }),
  one: (s: Plans) => { s.cards[1].btn = solid(BLUE); s.cards[1].box.border = BLUE },
}

export function PlanCards({ s }: { s: Plans }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, alignItems: "stretch" }}>
      {s.cards.map((c, i) => (
        <div key={i} data-fill="" style={{ background: c.box.bg, border: `1px solid ${c.box.border}`, borderRadius: c.box.radius, padding: c.box.pad, textAlign: c.box.center ? "center" : "left", transition: GLIDE }}>
          <Stack gaps={[14, 4, 20]} align={c.box.center ? "center" : "flex-start"}>
            <div data-k={`mark${i}`} style={{ display: "grid", placeItems: "center", width: c.mark.size, height: c.mark.size, background: c.mark.bg, borderRadius: c.mark.radius, fontSize: 18, color: INK }}>{COPY[i].mark}</div>
            <T k={`title${i}`} s={c.title}>{COPY[i].name}</T>
            <T k={`note${i}`} s={c.note}>{COPY[i].note}</T>
            <T k={`btn${i}`} s={c.btn} style={{ whiteSpace: "nowrap" }}>{s.label[i]}</T>
          </Stack>
        </div>
      ))}
    </div>
  )
}

/** A member list with five slips in it: each data-spot is something to point at. */
export function MemberPage() {
  const row = (id: string, name: string, role: string, date: string, action: string, look: Partial<{ avatar: number; action: React.CSSProperties }>) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderTop: `1px solid ${LINE}` }}>
      <div data-spot={`${id}-avatar`} style={{ display: "grid", placeItems: "center", width: 32, height: 32, flexShrink: 0, borderRadius: look.avatar ?? 16, background: "#E7E5E0", fontSize: 13, color: INK }}>{name[0]}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <T s={{ size: 15, color: INK }}>{name}</T>
        <T s={meta(13)}>{role}</T>
      </div>
      <span data-spot={`${id}-date`} style={{ fontSize: 13, color: GREY }}>{date}</span>
      <span data-spot={`${id}-action`} style={{ fontSize: 13, color: INK, padding: "4px 10px", border: "1px solid #C9C9C9", borderRadius: 6, ...look.action }}>{action}</span>
    </div>
  )
  return (
    <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <span data-spot="h1" style={{ fontSize: 17, fontWeight: 600, color: INK }}>管理员</span>
        <span data-spot="add" style={{ fontSize: 14, color: "#fff", background: INK, padding: "6px 14px", borderRadius: 6 }}>添加成员</span>
      </div>
      {row("a", "顾宁", "店长", "2026-03-02 加入", "移除", {})}
      {row("b", "何以安", "财务", "2026-03-09 加入", "移除", { avatar: 6 })}
      <div style={{ marginTop: 26, marginBottom: 14 }}>
        <span data-spot="h2" style={{ fontSize: 15, fontWeight: 400, color: GREY }}>店员</span>
      </div>
      {row("c", "梁一舟", "早班", "4 月 1 号加入", "移除", {})}
      {row("d", "苏禾", "晚班", "2026-04-18 加入", "删掉", {})}
      {row("e", "陈牧", "晚班", "2026-05-06 加入", "移除", { action: { borderRadius: 20, background: "#EFEFEF", borderColor: "#EFEFEF" } })}
    </div>
  )
}

export const memberNames: Record<string, string> = {
  h1: "小标题「管理员」", h2: "小标题「店员」", add: "添加成员按钮",
  ...Object.fromEntries([["a", "顾宁"], ["b", "何以安"], ["c", "梁一舟"], ["d", "苏禾"], ["e", "陈牧"]].flatMap(([k, n]) => [[`${k}-avatar`, `${n}的头像`], [`${k}-date`, `${n}的加入日期`], [`${k}-action`, `${n}那行的按钮`]])),
}
