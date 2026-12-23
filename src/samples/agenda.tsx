import { toGrey } from "@/lab/color-math"
import { contrastOf } from "@/lab/measure"
import { GLIDE, Stack } from "./parts"
import { GREY, INK, LINE, PAPER } from "./look"

/** One day's plan. Five blocks whose colours say nothing until their lightness does. */
type Block = { bg: string; ink: string }
export type Agenda = { blocks: [Block, Block, Block, Block, Block]; grey: boolean; bar: string | null }

const w = (bg: string): Block => ({ bg, ink: "#FFFFFF" })

export const agendaBad: Agenda = {
  blocks: [w("#D9480F"), w("#2B8A3E"), w("#7048E8"), w("#C2255C"), w("#1971C2")],
  grey: false,
  bar: null,
}

const ITEMS = [
  ["8:00", "送孩子上学", "20 分钟"],
  ["10:30", "体检，空腹", "一小时"],
  ["12:30", "和老周吃饭", "一小时"],
  ["15:00", "取修好的相机", "十分钟"],
  ["19:00", "读书会", "两小时"],
]

export function AgendaDay({ s }: { s: Agenda }) {
  const see = (c: string) => (s.grey ? toGrey(c) : c)
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24 }}>
      <Stack gaps={[2, 14, 6, 6, 6, 6]}>
        <div data-t="" style={{ fontSize: 20, fontWeight: 600, color: INK }}>周三</div>
        <div data-t="" style={{ fontSize: 13, color: GREY }}>最要紧的是体检，别吃早饭</div>
        {ITEMS.map(([time, name, long], i) => {
          const b = s.blocks[i]
          return (
            <div key={i} data-k={`b${i}`} style={{ display: "flex", alignItems: "baseline", gap: 12, background: see(b.bg), color: see(b.ink), borderRadius: 8, padding: "10px 14px", transition: `${GLIDE}, color .65s`, boxShadow: s.bar && i === 1 ? `inset 4px 0 ${see(s.bar)}` : undefined }}>
              <span data-t="" style={{ fontSize: 14, width: 44, color: "inherit" }}>{time}</span>
              <span data-t="" style={{ fontSize: 15, fontWeight: 500, flex: 1, color: "inherit" }}>{name}</span>
              <span data-t="" style={{ fontSize: 13, color: "inherit" }}>{long}</span>
            </div>
          )
        })}
      </Stack>
    </div>
  )
}

const soft = (bg: string): Block => ({ bg, ink: INK })

export const agendaMoves = {
  grey: (s: Agenda) => void (s.grey = true),
  step(s: Agenda) {
    s.blocks = [soft("#EFEFEF"), w("#3A3A3A"), soft("#EFEFEF"), soft("#EFEFEF"), soft("#EFEFEF")]
  },
  tint(s: Agenda) {
    s.grey = false
    s.blocks[1] = w("#9A3412")
  },
  rest(s: Agenda) {
    s.blocks[0] = soft("#E9F0F7")
    s.blocks[2] = soft("#EAF3EA")
    s.blocks[3] = soft("#E9F0F7")
    s.blocks[4] = soft("#EAF3EA")
  },
}

/** How far the main block stands out from the others: its lightness against theirs, as a contrast ratio. */
export const standsOut = (s: Agenda) => Math.min(...[0, 2, 3, 4].map((i) => contrastOf(s.blocks[1].bg, s.blocks[i].bg)))
