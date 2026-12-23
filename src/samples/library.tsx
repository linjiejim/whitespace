import { Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, RED, TINT, meta, outline, solid, title } from "./look"

/** A list of borrowed books in every state it can be in: once as if only the good day had been drawn, once cared for. */
export type StateName = "ideal" | "empty" | "loading" | "error" | "one" | "full"

const BOOKS = [
  ["海边的灯塔", "4 月 12 日还"],
  ["一口井的历史", "4 月 18 日还"],
  ["怎样修好一把椅子", "4 月 18 日还"],
  ["给孩子的星图", "5 月 2 日还"],
]
const LONG = ["关于城市边缘地带社区营造、口述历史与公共空间改造实践的一百个田野笔记（第三辑，增订本）", "已过期 41 天，请尽快归还"]

const Row = ({ name, due, care, late }: { name: string; due: string; care: boolean; late?: boolean }) => (
  <div style={{ display: "flex", alignItems: care ? "center" : "flex-start", gap: 12, padding: "11px 0", borderTop: `1px solid ${LINE}` }}>
    <div style={{ width: 28, height: 38, borderRadius: 3, background: "#C9B89B", flexShrink: 0 }} />
    <div style={{ flex: 1, minWidth: 0 }}>
      <T s={{ size: 15, color: INK }} style={care ? { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } : undefined}>{name}</T>
      <T s={{ ...meta(13), color: late && care ? RED : GREY }}>{due}</T>
    </div>
    <T s={{ size: 13, weight: 500, color: INK, border: "#C9C9C9", pad: [4, 10], radius: 6 }} style={{ whiteSpace: care ? "nowrap" : "normal", flexShrink: care ? 0 : 1 }}>续借</T>
  </div>
)

const Bar = ({ w, h = 14 }: { w: number | string; h?: number }) => <div style={{ width: w, height: h, borderRadius: 4, background: "#E9E8E5" }} />

export function LibraryList({ state, care }: { state: StateName; care: boolean }) {
  const count = state === "empty" ? 0 : state === "one" ? 1 : state === "full" ? 27 : 4
  let inside: React.ReactNode
  if (state === "ideal") inside = BOOKS.map(([n, d]) => <Row key={n} name={n} due={d} care={care} />)
  else if (state === "one")
    inside = (
      <>
        <Row name={BOOKS[0][0]} due={BOOKS[0][1]} care={care} />
        {care && <div style={{ borderTop: `1px solid ${LINE}`, paddingTop: 12 }}><T s={meta(13)}>还能再借 9 本</T></div>}
      </>
    )
  else if (state === "full")
    inside = (
      <>
        <Row name={LONG[0]} due={LONG[1]} care={care} late />
        {BOOKS.slice(0, care ? 3 : 4).map(([n, d]) => <Row key={n} name={n} due={d} care={care} />)}
        {care ? <div style={{ borderTop: `1px solid ${LINE}`, paddingTop: 12 }}><T s={{ size: 14, weight: 500, color: INK }}>看其余 23 本</T></div> : BOOKS.slice(1, 3).map(([n, d]) => <Row key={`${n}2`} name={n} due={d} care={care} />)}
      </>
    )
  else if (state === "empty")
    inside = care ? (
      <div style={{ textAlign: "center", padding: "36px 20px 28px", borderTop: `1px solid ${LINE}` }}>
        <Stack gaps={[4, 16]} align="center">
          <T s={title(16)}>还没有借书</T>
          <T s={meta(14)}>借到的书会列在这里，到期前三天提醒你。</T>
          <T s={{ ...solid(), size: 14 }}>去找一本</T>
        </Stack>
      </div>
    ) : null
  else if (state === "loading")
    inside = care ? (
      [0, 1, 2, 3].map((i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderTop: `1px solid ${LINE}` }}>
          <Bar w={28} h={38} />
          <div style={{ flex: 1, display: "grid", gap: 8 }}><Bar w={[120, 150, 170, 130][i]} /><Bar w={90} h={11} /></div>
        </div>
      ))
    ) : null
  else
    inside = care ? (
      <div style={{ borderTop: `1px solid ${LINE}`, paddingTop: 14 }}>
        <div style={{ background: TINT, borderRadius: 8, padding: 16 }}>
          <Stack gaps={[4, 12]} align="flex-start">
            <T s={title(15)}>没能取到你的借书单</T>
            <T s={meta(14)}>图书馆的系统没有回应。书还在你名下，不会因此过期。</T>
            <T s={{ ...outline(), size: 14, pad: [6, 14] }}>再试一次</T>
          </Stack>
        </div>
      </div>
    ) : (
      <T s={{ size: 14, color: RED }}>TypeError: Cannot read properties of null (reading &#39;items&#39;)</T>
    )
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: "22px 24px", minHeight: 330 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
        <T s={title(18)}>我借的书</T>
        <T s={meta(13)}>{care && (state === "loading" || state === "error") ? "" : care && !count ? "" : state === "loading" || state === "error" ? "共 0 本" : `共 ${count} 本`}</T>
      </div>
      {inside}
    </div>
  )
}

export type Empty = { words: 0 | 1 | 2 | 3; button: boolean; hint: boolean }
export const emptyBad: Empty = { words: 0, button: false, hint: false }

/** An empty favourites page, filled in one sentence at a time. */
export function EmptyPage({ s }: { s: Empty }) {
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24, height: 290, display: "flex", flexDirection: "column" }}>
      <T s={title(18)}>收藏的路线</T>
      <div style={{ flex: 1, display: "grid", placeItems: "center" }}>
        <Stack gaps={[4, 16, 10]} align="center">
          {s.words === 1 && <T k="t" s={meta(14)}>暂无数据</T>}
          {s.words >= 2 && <T k="t" s={title(16)}>还没有收藏路线</T>}
          {s.words >= 3 && <T k="d" s={meta(14)}>看到想走的，点一下星，下次出门就在这里找。</T>}
          {s.button && <T k="b" s={{ ...solid(), size: 14 }}>看看附近的路线</T>}
          {s.hint && <T k="h" s={meta(13)}>这周最多人走的：西岭半日，6.2 公里</T>}
        </Stack>
      </div>
    </div>
  )
}
