import { GLIDE, Stack } from "./parts"

/** Code on the left, what it draws on the right. */
export type CodeCard = {
  /** [text, marked]: a marked line is the one a step touched. */
  code: [string, boolean?][]
  dark: boolean
}

const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, "PingFang SC", monospace'

export function CodeBox({ lines, size = 13 }: { lines: [string, boolean?][]; size?: number }) {
  return (
    <div style={{ background: "#16181D", borderRadius: 10, padding: "14px 0", fontFamily: MONO, fontSize: size, lineHeight: 1.7, color: "#D6DAE1", overflow: "hidden" }}>
      {lines.map(([text, on], i) => (
        <div key={i} style={{ padding: "0 14px", minHeight: "1.7em", whiteSpace: "pre", background: on ? "rgba(255,255,255,.1)" : undefined, boxShadow: on ? "inset 2px 0 #7CB7FF" : undefined }}>
          {text}
        </div>
      ))}
    </div>
  )
}

export function CodeAndCard({ s }: { s: CodeCard }) {
  const c = s.dark ? { bg: "#1B1C1F", ink: "#EDEDED", grey: "#A3A6AD", line: "#34363B", accent: "#8AB4FF", on: "#101318" } : { bg: "#FFFFFF", ink: "#1A1A1A", grey: "#666666", line: "#E3E3E3", accent: "#1D4ED8", on: "#FFFFFF" }
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 220px", gap: 16, alignItems: "start" }}>
      <CodeBox lines={s.code} />
      <div style={{ background: c.bg, border: `1px solid ${c.line}`, borderRadius: 12, padding: 20, transition: `${GLIDE}, color .65s` }}>
        <Stack gaps={[4, 2, 16, 10]} align="flex-start">
          <div data-t="" style={{ fontSize: 17, fontWeight: 600, color: c.ink }}>手冲壶 600 ml</div>
          <div data-t="" style={{ fontSize: 13, color: c.grey }}>细口，电磁炉可用</div>
          <div data-t="" style={{ fontSize: 13, color: c.grey }}>两天内发货</div>
          <div data-t="" style={{ fontSize: 14, fontWeight: 500, color: c.on, background: c.accent, padding: "7px 16px", borderRadius: 8 }}>加入购物车</div>
          <div data-t="" style={{ fontSize: 13, color: c.accent, textDecoration: "underline" }}>看看尺寸</div>
        </Stack>
      </div>
    </div>
  )
}
