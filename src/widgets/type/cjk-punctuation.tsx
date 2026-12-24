import * as React from "react"
import { Artboard, ControlField, Lab, LabControls, LabNote, LabReadouts, LabStage, Readout, Segmented, SliderField, SwitchField, Redesign, defineRedesign, px, trace } from "@/lab"
import { NO_END, NO_START, PASSAGE, PROPER, Passage, TYPED, squeezable, type Letter, type Setting } from "@/samples/punct"

const def = defineRedesign<Letter>({
  title: "同一段话，标点改三遍",
  width: 340,
  base: { width: 288, size: 16, breaks: "anywhere", squeeze: false, text: TYPED },
  baseNote: "半角标点，三种引号，省略号是三个点。换行也没人管，冒号、句点随时可能跑到行首。",
  steps: [
    { title: "换成中文标点", note: "全角的「，。：」，引号统一成一种，省略号占两格。字和字之间有了呼吸。", say: "全角的逗号、句号、冒号，引号统一成一种，省略号占两格。字和字之间有了呼吸。", change: (s) => void (s.text = PROPER) },
    { title: "避头尾", note: "标点不站行首，前引号不留行尾。该换行的地方往前挪一两个字。", change: (s) => void (s.breaks = "strict") },
    { title: "挤一挤", note: "「。」和后引号连着时，中间那半格空挤掉。连着的几处都收紧了，句子读着不断气。", say: "句号和后引号连着时，中间那半格空挤掉。连着的几处都收紧了，句子读着不断气。", change: (s) => void (s.squeeze = true) },
  ],
  render: (s) => <Passage s={s} text={s.text} />,
})

export const PunctRedesign = () => <Redesign def={def} show={[]} />

type Mark = { left: number; top: number; width: number; height: number; kind: "start" | "end" }

/** Which marks sit where they may not, read off the page: the first and last character of every line. */
function findMarks(root: HTMLElement, scale: number): { marks: Mark[]; lines: number } {
  const box = root.getBoundingClientRect()
  const chars = [...root.querySelectorAll<HTMLElement>("[data-c]")].map((el) => ({ c: el.textContent ?? "", r: el.getBoundingClientRect() }))
  const marks: Mark[] = []
  let lines = chars.length ? 1 : 0
  const add = (r: DOMRect, kind: Mark["kind"]) => marks.push({ left: (r.left - box.left) / scale, top: (r.top - box.top) / scale, width: r.width / scale, height: r.height / scale, kind })
  chars.forEach(({ c, r }, i) => {
    const prev = chars[i - 1]
    if (!prev || r.top - prev.r.top < 2) return
    lines++
    if (NO_START.includes(c)) add(r, "start")
    if (NO_END.includes(prev.c)) add(prev.r, "end")
  })
  return { marks, lines }
}

const START: Setting = { width: 336, size: 16, breaks: "anywhere", squeeze: false }

export function PunctLab() {
  const [s, setS] = React.useState(START)
  const [scale, setScale] = React.useState(1)
  const [found, setFound] = React.useState<{ marks: Mark[]; lines: number }>({ marks: [], lines: 0 })
  const board = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    if (board.current) setFound(findMarks(board.current, scale))
  }, [s, scale])
  const set = (patch: Partial<Setting>) => setS((old) => ({ ...old, ...patch }))
  const start = found.marks.filter((m) => m.kind === "start").length
  const end = found.marks.length - start
  const pairs = squeezable(PASSAGE).length
  return (
    <Lab title="句号跑到行首了" hint="拖宽度，看换行会把哪些标点甩到不该去的地方。粉框是当场找出来的。" onReset={() => setS(START)}>
      <LabStage>
        <Artboard width={530} minHeight={330} boardRef={board} onScale={setScale} label="一段带引号和括号的话">
          <div style={{ position: "relative" }}>
            <Passage s={s} />
            {found.marks.map((m, i) => (
              <span key={i} aria-hidden className="pointer-events-none absolute rounded-xs" style={{ left: m.left - 1, top: m.top, width: Math.max(m.width, 10) + 2, height: m.height, boxShadow: `inset 0 0 0 1.5px ${trace.edge}` }} />
            ))}
          </div>
        </Artboard>
      </LabStage>
      <LabControls columns={2}>
        <SliderField label="一行多宽" value={s.width} onChange={(width) => set({ width })} min={176} max={480} step={8} format={px} />
        <ControlField label="换行">
          <Segmented
            size="sm"
            aria-label="换行"
            value={s.breaks}
            onValueChange={(v) => set({ breaks: v as Setting["breaks"] })}
            options={[
              { value: "anywhere", label: "满了就断" },
              { value: "strict", label: "避开标点" },
            ]}
          />
        </ControlField>
        <SwitchField label="连着的标点挤一挤" checked={s.squeeze} onChange={(squeeze) => set({ squeeze })} />
      </LabControls>
      <LabReadouts>
        <Readout label="行首不该有的" value={`${start} 处`} color={trace.edge} />
        <Readout label="行尾不该有的" value={`${end} 处`} color={trace.edge} />
        <Readout label="挤掉的空" value={s.squeeze ? `${pairs / 2} 个字宽` : "0"} />
        <Readout label="一共" value={`${found.lines} 行`} />
      </LabReadouts>
      <LabNote tone={found.marks.length ? "bad" : s.squeeze ? "good" : "neutral"}>
        {found.marks.length
          ? `${start ? "有标点站在了行首，像是下一句的开头" : "有开引号或括号留在了行尾，和它要包的字分开了"}。换成「避开标点」试试。`
          : s.breaks === "anywhere"
            ? "这个宽度碰巧没事。换个宽度，或者换部手机，就不一定了。"
            : s.squeeze
              ? "标点都站对了地方，连着的几个也不再空出一大块。"
              : "标点都站对了地方。再看「。」后面跟着「的几处，中间空了一大块，打开开关挤一挤。"}
      </LabNote>
    </Lab>
  )
}
