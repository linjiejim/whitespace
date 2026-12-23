import { GLIDE, Stack, T, type TextLook } from "./parts"
import { BLUE, GREY, INK, LINE, PAPER, RED, TINT, body, outline, solid, title } from "./look"

/** Three messages from one app. Uniform: three identical dialogs. Consistent: one family, each fit for its news. */
type Msg = { title: string; text: string; ok?: string; cancel?: string; okLook: TextLook; tone: string; bg: string; border: string; dialog: boolean; shadow: boolean }
export type Messages = { m: [Msg, Msg, Msg] }

const dialog = (t: string, text: string): Msg => ({ title: t, text, ok: "确定", cancel: "取消", okLook: solid(BLUE), tone: INK, bg: PAPER, border: LINE, dialog: true, shadow: true })

export const messagesBad: Messages = {
  m: [dialog("提示", "保存成功！"), dialog("提示", "今晚 23:00 到 24:00 系统维护，期间不能下单。"), dialog("提示", "确定删除「春季菜单」吗？")],
}

export function MessageSet({ s }: { s: Messages }) {
  return (
    <Stack gaps={14} style={{ padding: "4px 24px 28px" }}>
      {s.m.map((m, i) => (
        <div key={i} data-fill="" data-k={`box${i}`} style={{ background: m.bg, border: `1px solid ${m.border}`, borderRadius: 10, padding: m.dialog ? 20 : "12px 16px", boxShadow: m.shadow ? "0 8px 24px rgba(0,0,0,.1)" : "none", transition: GLIDE }}>
          <div style={{ display: "flex", flexDirection: m.dialog ? "column" : "row", alignItems: m.dialog ? "stretch" : "center", gap: m.dialog ? 6 : 10 }}>
            {m.title && <T k={`t${i}`} s={{ ...title(m.dialog ? 17 : 15), color: m.tone }} style={{ flexShrink: 0 }}>{m.title}</T>}
            <T k={`x${i}`} s={m.dialog ? { ...body(15), color: GREY } : { ...body(14), color: INK }} style={{ flex: 1 }}>{m.text}</T>
            {(m.ok || m.cancel) && (
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: m.dialog ? 12 : 0 }}>
                {m.cancel && <T k={`c${i}`} s={{ ...outline(), size: 14, pad: [6, 14] }}>{m.cancel}</T>}
                {m.ok && <T k={`o${i}`} s={{ ...m.okLook, size: 14, pad: m.dialog ? [6, 14] : [2, 0] }}>{m.ok}</T>}
              </div>
            )}
          </div>
        </div>
      ))}
    </Stack>
  )
}

export const messageMoves = {
  toast(s: Messages) {
    Object.assign(s.m[0], { title: "", text: "菜单已保存", ok: "撤销", cancel: undefined, okLook: { size: 14, weight: 500, color: INK }, dialog: false })
  },
  banner(s: Messages) {
    Object.assign(s.m[1], { title: "今晚维护", text: "23:00 到 24:00 不能下单", ok: undefined, cancel: undefined, dialog: false, shadow: false, bg: TINT, border: TINT })
  },
  danger(s: Messages) {
    Object.assign(s.m[2], { title: "删除「春季菜单」？", text: "里面的 18 道菜会一起删掉，找不回来。", ok: "删除菜单", okLook: solid(RED) })
  },
}
