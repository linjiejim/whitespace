import { GLIDE, Stack, T, type TextLook } from "./parts"
import { GREY, INK, LINE, PAPER, RED, body, meta, outline, solid, title } from "./look"

/** Asking before throwing a trip away: a question nobody can answer, made answerable. */
export type Ask = { title: string; text: string; list: boolean; yes: string; no: string; yesLook: TextLook; noLook: TextLook; undo: boolean }

export const askBad: Ask = {
  title: "提示",
  text: "该操作可能导致数据异常，是否继续？",
  list: false,
  yes: "确定",
  no: "取消",
  yesLook: solid(),
  noLook: solid("#8A8A8A"),
  undo: false,
}

export function AskBox({ s }: { s: Ask }) {
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 14, padding: 24, transition: GLIDE }}>
      <Stack gaps={[8, 16, 20]}>
        <T k="title" s={title(18)}>{s.title}</T>
        <T k="text" s={{ ...body(15), color: s.list ? GREY : INK }}>{s.text}</T>
        {s.list && (
          <div data-k="list" style={{ background: "#F7F6F4", borderRadius: 8, padding: "10px 14px" }}>
            <Stack gaps={4}>
              <T s={body(14)}>23 条行程、6 张车票照片</T>
              <T s={body(14)}>和你一起编辑的两个人也会看不到</T>
            </Stack>
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8 }}>
          {s.undo && <T k="undo" s={meta(13)} style={{ marginRight: "auto" }}>30 天内可以找回</T>}
          <T k="no" s={s.noLook}>{s.no}</T>
          <T k="yes" s={s.yesLook}>{s.yes}</T>
        </div>
      </Stack>
    </div>
  )
}

export const askMoves = {
  what(s: Ask) {
    s.title = "删除「四月 青岛」？"
    s.text = "这趟行程会从所有设备上消失，包括："
    s.list = true
  },
  verbs(s: Ask) {
    s.yes = "删除行程"
    s.no = "留着"
  },
  look(s: Ask) {
    s.yesLook = solid(RED)
    s.noLook = outline()
  },
  undo(s: Ask) {
    s.undo = true
  },
}
