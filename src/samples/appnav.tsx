import { GLIDE, T } from "./parts"
import { GREY, INK, LINE, PAPER, TINT, body, meta, title } from "./look"

/** A community centre's site map as a sidebar: too many doors, then fewer with names people know. */
export type NavState = { words: "inside" | "plain"; groups: boolean; here: boolean; crumb: boolean; trim: boolean }

export const navBad: NavState = { words: "inside", groups: false, here: false, crumb: false, trim: false }

const INSIDE = ["资源中心", "场域预约", "赋能课程", "会员矩阵", "生态伙伴", "内容运营", "数字档案", "服务触点", "个人中心"]
const PLAIN = ["活动室", "订场地", "课程", "会员卡", "合作单位", "通知", "老照片", "联系我们", "我的"]
const GROUPS = [["来参加", [2, 5, 6]], ["用场地", [0, 1]], ["我的事", [3, 8]]] as const

export function NavPage({ s }: { s: NavState }) {
  const words = s.words === "inside" ? INSIDE : PLAIN
  const item = (i: number) => {
    const on = s.here && i === 1
    return (
      <div key={i} data-k={`n${i}`} style={{ background: on ? "#E4E3E0" : "transparent", borderRadius: 6, padding: "5px 10px", transition: GLIDE }}>
        <T s={{ size: 14, color: on ? INK : "#4A4A4A", weight: on ? 600 : 400 }}>{words[i]}</T>
      </div>
    )
  }
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, overflow: "hidden", display: "grid", gridTemplateColumns: "150px 1fr", height: 424 }}>
      <div data-fill="" style={{ background: TINT, borderRight: `1px solid ${LINE}`, padding: 12 }}>
        <T s={{ size: 15, weight: 600, color: INK }} style={{ padding: "4px 10px 10px" }}>桥东社区</T>
        {s.groups
          ? GROUPS.map(([name, ids]) => (
              <div key={name} style={{ marginBottom: 10 }}>
                <T k={`g${name}`} s={{ size: 12, color: GREY }} style={{ padding: "2px 10px" }}>{name}</T>
                {ids.map(item)}
              </div>
            ))
          : words.map((_, i) => item(i))}
        {s.groups && !s.trim && [4, 7].map(item)}
      </div>
      <div style={{ padding: "18px 22px" }}>
        {s.crumb && <T k="crumb" s={meta(13)} style={{ marginBottom: 6 }}>订场地 / 羽毛球馆 / <span style={{ color: INK }}>周六下午</span></T>}
        <T k="h" s={title(20)}>{s.crumb ? "羽毛球馆，周六下午" : "预约详情"}</T>
        <T s={{ ...body(14), color: GREY }} style={{ marginTop: 6 }}>两块场地，每小时 40 元。带球拍，馆里有水。</T>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 16 }}>
          {["13:00", "14:00", "15:00", "16:00", "17:00", "18:00"].map((t, i) => (
            <T key={t} s={{ size: 14, color: i === 1 || i === 2 ? "#8A8A8A" : INK, bg: i === 1 || i === 2 ? TINT : PAPER, border: LINE, pad: [8, 0], radius: 8 }} style={{ textAlign: "center" }}>{t}{i === 1 || i === 2 ? " 满" : ""}</T>
          ))}
        </div>
        {s.trim && <T k="foot" s={meta(13)} style={{ marginTop: 40 }}>合作单位　联系我们</T>}
      </div>
    </div>
  )
}
