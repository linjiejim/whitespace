import { GLIDE, Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, TINT, body, meta, outline, solid, title } from "./look"

/** Changing one guest's dinner: first through three stacked dialogs, then where the guest is. */
export type Guest = { mode: "stack" | "dialog" | "drawer" | "inline"; layers: number }
export const guestBad: Guest = { mode: "stack", layers: 3 }

const GUESTS = [["外婆", "软一点，少盐"], ["表姐一家", "两大一小"], ["周老师", "不吃香菜"], ["阿杜", "晚到半小时"], ["邻居小满", "带一瓶酒"]]

const Box = ({ k, w, x, y, children, h }: { k: string; w: number; x: number; y: number; h?: number; children: React.ReactNode }) => (
  <div data-k={k} data-fill="" style={{ position: "absolute", left: x, top: y, width: w, height: h, background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 18, boxShadow: "0 14px 40px rgba(0,0,0,.2)", transition: GLIDE }}>{children}</div>
)

export function GuestPage({ s }: { s: Guest }) {
  const veil = s.mode === "stack" ? 0.16 * s.layers : s.mode === "dialog" ? 0.3 : 0
  return (
    <div data-fill="" style={{ position: "relative", background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, height: 350, overflow: "hidden", padding: "20px 24px" }}>
      <T s={title(18)}>除夕的客人</T>
      <div style={{ marginTop: 10, width: s.mode === "drawer" ? 246 : "auto" }}>
        {GUESTS.map(([n, note], i) => {
          const open = s.mode === "inline" && i === 2
          const on = i === 2 && s.mode !== "stack" && s.mode !== "dialog"
          return (
            <div key={n} data-k={`g${i}`} style={{ borderTop: `1px solid ${LINE}`, padding: "9px 8px", background: on && !open ? TINT : "transparent", transition: GLIDE }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <T s={{ size: 15, color: INK }}>{n}</T>
                {open ? (
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <div data-k="edit" style={{ border: `1.5px solid ${INK}`, borderRadius: 6, padding: "3px 10px", width: 150 }}><T s={{ size: 14, color: INK }}>不吃香菜，</T></div>
                    <T s={meta(13)}>回车保存</T>
                  </div>
                ) : (
                  <T s={meta(13)}>{note}</T>
                )}
              </div>
            </div>
          )
        })}
      </div>
      {veil > 0 && <div style={{ position: "absolute", inset: 0, background: `rgba(20,20,20,${veil})` }} />}
      {s.mode === "stack" && (
        <>
          <Box k="d1" w={300} h={230} x={90} y={34}><T s={title(16)}>客人资料</T><T s={meta(14)} style={{ marginTop: 8 }}>周老师，两位，不吃香菜</T></Box>
          {s.layers > 1 && <Box k="d2" w={280} h={190} x={130} y={74}><T s={title(16)}>编辑忌口</T><T s={meta(14)} style={{ marginTop: 8 }}>不吃香菜</T></Box>}
          {s.layers > 2 && (
            <Box k="d3" w={260} x={170} y={128}>
              <Stack gaps={[6, 14]}>
                <T s={title(16)}>提示</T>
                <T s={{ ...body(14), color: GREY }}>是否保存修改？</T>
                <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                  <T s={{ ...outline(), size: 13, pad: [5, 12] }}>取消</T>
                  <T s={{ ...solid(), size: 13, pad: [5, 12] }}>确定</T>
                </div>
              </Stack>
            </Box>
          )}
        </>
      )}
      {(s.mode === "dialog" || s.mode === "drawer") && (
        <Box k="d1" w={s.mode === "drawer" ? 230 : 300} h={s.mode === "drawer" ? 350 : undefined} x={s.mode === "drawer" ? 288 : 110} y={s.mode === "drawer" ? 0 : 70}>
          <Stack gaps={[12, 5, 14, 5, 16]}>
            <T s={title(16)}>周老师</T>
            <T s={{ size: 13, weight: 500, color: INK }}>几位</T>
            <div style={{ border: "1px solid #B9B9B9", borderRadius: 6, padding: "5px 10px", width: 70 }}><T s={{ size: 14, color: INK }}>2</T></div>
            <T s={{ size: 13, weight: 500, color: INK }}>忌口</T>
            <div style={{ border: "1px solid #B9B9B9", borderRadius: 6, padding: "5px 10px" }}><T s={{ size: 14, color: INK }}>不吃香菜</T></div>
            <T s={{ ...solid(), size: 14, pad: [6, 14] }} style={{ display: "inline-block" }}>保存</T>
          </Stack>
        </Box>
      )}
    </div>
  )
}
