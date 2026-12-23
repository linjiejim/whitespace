import { GLIDE, Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, RED, TINT, meta, outline, solid, title } from "./look"

/** Settings for a family photo app, in the order the engineers added them. */
export type Settings = { grouped: boolean; words: boolean; notes: boolean; controls: boolean; trim: boolean; danger: boolean; save: "button" | "now" }
export const settingsBad: Settings = { grouped: false, words: false, notes: false, controls: false, trim: false, danger: false, save: "button" }

type Item = { id: string; raw: string; name: string; note?: string; kind: "switch" | "pick" | "action"; on?: boolean; value?: string; group: 0 | 1 | 2; rare?: boolean }
const ITEMS: Item[] = [
  { id: "sync", raw: "启用 WiFi Only 同步模式", name: "只用无线网上传", note: "关掉后，出门在外也会用流量传照片", kind: "switch", on: true, group: 0 },
  { id: "del", raw: "注销", name: "删除账号", note: "照片会一起删掉，找不回来", kind: "action", group: 2 },
  { id: "face", raw: "人脸聚类", name: "按人整理照片", note: "只在这台手机上识别，不会传出去", kind: "switch", on: true, group: 0 },
  { id: "push", raw: "消息推送", name: "家人传了新照片时提醒我", kind: "switch", on: true, group: 1 },
  { id: "qual", raw: "压缩等级（1/2/3）", name: "上传的照片", kind: "pick", value: "原图", note: "原图大约多占一倍空间", group: 0 },
  { id: "log", raw: "Debug 日志上报", name: "出错时发送记录", kind: "switch", on: false, group: 1, rare: true },
  { id: "out", raw: "退出", name: "退出登录", kind: "action", group: 2 },
  { id: "week", raw: "周报", name: "每周日发一份回顾", kind: "switch", on: false, group: 1 },
  { id: "cdn", raw: "CDN 节点选择", name: "下载线路", kind: "pick", value: "自动", group: 0, rare: true },
]
const GROUPS = ["照片", "提醒", "账号"]

export const shownOf = (s: Settings) => ITEMS.filter((i) => !(s.trim && i.rare)).length

export function SettingsPage({ s }: { s: Settings }) {
  const items = ITEMS.filter((i) => !(s.trim && i.rare))
  const control = (i: Item) => {
    if (i.kind === "action") return <T s={{ size: 14, weight: 500, color: s.danger && i.id === "del" ? RED : INK, border: s.danger && i.id === "del" ? "#E3B1AC" : "#C9C9C9", pad: [5, 12], radius: 7 }} style={{ whiteSpace: "nowrap" }}>{s.words ? (i.id === "del" ? "删除账号" : "退出") : "执行"}</T>
    if (i.kind === "pick") return <T s={{ size: 14, color: INK, border: "#C9C9C9", pad: [5, 12], radius: 7 }} style={{ whiteSpace: "nowrap" }}>{s.controls ? `${i.value} ⌄` : "3"}</T>
    if (!s.controls) return <T s={{ size: 14, color: INK, border: "#C9C9C9", pad: [3, 8], radius: 4 }} style={{ whiteSpace: "nowrap" }}>{i.on ? "是 ⌄" : "否 ⌄"}</T>
    return <div style={{ width: 38, height: 22, borderRadius: 11, background: i.on ? INK : "#C9C9C9", padding: 2, flexShrink: 0 }}><div style={{ width: 18, height: 18, borderRadius: 9, background: PAPER, marginLeft: i.on ? 16 : 0 }} /></div>
  }
  const row = (i: Item) => (
    <div key={i.id} data-k={i.id} style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "space-between", borderTop: `1px solid ${LINE}`, padding: "10px 0", minHeight: 46 }}>
      <div style={{ minWidth: 0 }}>
        <T s={{ size: 15, color: INK }}>{s.words ? i.name : i.raw}</T>
        {s.notes && i.note && <T s={meta(13)}>{i.note}</T>}
      </div>
      {control(i)}
    </div>
  )
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 26 }}>
      <T s={title(22)} style={{ marginBottom: 14 }}>设置</T>
      {s.grouped ? (
        <Stack gaps={26}>
          {GROUPS.map((g, n) => {
            const mine = items.filter((i) => i.group === n).sort((a, b) => Number(a.id === "del") - Number(b.id === "del"))
            const apart = s.danger && n === 2
            return (
              <div key={g} data-k={`g${n}`}>
                <T s={{ size: 14, weight: 600, color: GREY }} style={{ marginBottom: 6 }}>{g}</T>
                {mine.filter((i) => !(apart && i.id === "del")).map(row)}
                {apart && <div data-k="danger" style={{ border: "1px solid #E9C9C5", borderRadius: 10, padding: "0 14px", marginTop: 14, transition: GLIDE }}><div style={{ marginTop: -1 }}>{mine.filter((i) => i.id === "del").map(row)}</div></div>}
              </div>
            )
          })}
        </Stack>
      ) : (
        <div>{items.map(row)}</div>
      )}
      {s.save === "button" ? (
        <div data-k="save" style={{ display: "flex", gap: 8, marginTop: 18 }}><T s={solid()}>保存</T><T s={outline()}>重置</T></div>
      ) : (
        <T k="save" s={{ size: 13, color: GREY, bg: TINT, pad: [8, 12], radius: 8 }} style={{ marginTop: 22 }}>改了马上生效，不用保存</T>
      )}
    </div>
  )
}
