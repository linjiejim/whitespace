import * as React from "react"
import { Archive, Check } from "lucide-react"
import { Button, ControlField, Lab, LabControls, LabNote, LabReadouts, LabStage, Readout, Redesign, Segmented, defineRedesign } from "@/lab"
import { AskBox, askBad, askMoves, type Ask } from "@/samples/trash"

const def = defineRedesign<Ask>({
  title: "一个没法回答的问题",
  width: 420,
  base: askBad,
  baseNote: "「数据异常」是什么？「继续」的是什么？点哪个都心虚，多数人会赌一把「确定」。",
  steps: [
    { title: "说清后果", note: "标题写明删哪个，下面列出会一起没掉的东西。不用猜。", focus: ["title", "list"], change: askMoves.what },
    { title: "按钮说动作", note: "「删除行程」「留着」。只看按钮不看正文，也知道点了会怎样。", focus: ["yes", "no"], change: askMoves.verbs },
    { title: "分轻重", note: "两个实心并排像二选一。危险的那个用红色，安全的那个描边。", focus: ["yes", "no"], change: askMoves.look },
    { title: "留后路", note: "加一句「30 天内可以找回」。能反悔，人才敢点。", focus: ["undo"], change: askMoves.undo },
  ],
  render: (s) => <AskBox s={s} />,
})

export const CertaintyRedesign = () => <Redesign def={def} show={["contrast"]} />

const LETTERS = ["房东：四月的水电单", "图书馆：两本书后天到期", "牙科：确认周四 15:00", "妈妈：腌笃鲜的做法", "车管所：年检提醒", "合唱团：排练改到周六"]

type Mode = "silent" | "ask" | "undo"

/** Archive six letters three ways, counting what each way costs. The slow save is real time, not a drawing. */
export function ArchiveLab() {
  const [mode, setMode] = React.useState<Mode>("silent")
  const [left, setLeft] = React.useState(LETTERS)
  const [busy, setBusy] = React.useState<string | null>(null)
  const [asking, setAsking] = React.useState<string | null>(null)
  const [last, setLast] = React.useState<{ name: string; at: number } | null>(null)
  const [clicks, setClicks] = React.useState(0)
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  const reset = (m: Mode = "silent") => {
    clearTimeout(timer.current)
    setMode(m)
    setLeft(LETTERS)
    setBusy(null)
    setAsking(null)
    setLast(null)
    setClicks(0)
  }
  const remove = (name: string) => {
    setLast({ name, at: left.indexOf(name) })
    setLeft((old) => old.filter((n) => n !== name))
  }
  const press = (name: string) => {
    setClicks((c) => c + 1)
    if (mode === "undo") return remove(name)
    if (mode === "ask") return setAsking(name)
    if (busy) return
    setBusy(name)
    timer.current = setTimeout(() => {
      setBusy(null)
      remove(name)
    }, 1200)
  }
  const done = LETTERS.length - left.length
  return (
    <Lab title="归档六封信" hint="三种做法各把六封信归档一遍，感觉一下差别。" onReset={() => reset()}>
      <LabControls columns={1}>
        <ControlField label="点了以后">
          <Segmented
            size="sm"
            aria-label="点了以后"
            value={mode}
            onValueChange={(v) => reset(v as Mode)}
            options={[
              { value: "silent", label: "没反应，过一会儿才消失" },
              { value: "ask", label: "每次都问" },
              { value: "undo", label: "马上做，可以撤销" },
            ]}
          />
        </ControlField>
      </LabControls>
      <LabStage>
        <div className="mx-auto min-h-72 max-w-md">
          <ul className="divide-y rounded-lg border bg-background">
            {left.map((name) => (
              <li key={name} className="flex min-h-11 items-center gap-3 py-1 pl-4 pr-2">
                <span className="min-w-0 flex-1 truncate text-body">{name}</span>
                {asking === name ? (
                  <span className="flex items-center gap-1.5">
                    <span className="text-small text-muted-foreground">归档？</span>
                    <Button size="sm" variant="secondary" onClick={() => { setClicks((c) => c + 1); setAsking(null); remove(name) }}>归档</Button>
                    <Button size="sm" variant="ghost" onClick={() => { setClicks((c) => c + 1); setAsking(null) }}>算了</Button>
                  </span>
                ) : (
                  <Button size="sm" variant="ghost" onClick={() => press(name)} aria-label={`归档「${name}」`}>
                    <Archive />
                    归档
                  </Button>
                )}
              </li>
            ))}
            {left.length === 0 && (
              <li className="flex min-h-24 items-center justify-center gap-2 text-body text-muted-foreground">
                <Check aria-hidden className="size-4 text-success" />
                都归档了
              </li>
            )}
          </ul>
          {mode === "undo" && last && (
            <div aria-live="polite" className="mt-3 flex items-center gap-3 rounded-lg border bg-popover px-4 py-2 text-small shadow-popover">
              <span className="min-w-0 flex-1 truncate">已归档「{last.name}」</span>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setClicks((c) => c + 1)
                  setLeft((old) => [...old.slice(0, last.at), last.name, ...old.slice(last.at)])
                  setLast(null)
                }}
              >
                撤销
              </Button>
            </div>
          )}
        </div>
      </LabStage>
      <LabReadouts>
        <Readout label="已归档" value={`${done} / ${LETTERS.length}`} />
        <Readout label="点了" value={`${clicks} 次`} />
        <Readout label="点错了怎么办" value={mode === "undo" ? "点「撤销」" : mode === "ask" ? "事先拦着" : "没办法"} />
      </LabReadouts>
      <LabNote tone={mode === "undo" ? "good" : "warn"}>
        {mode === "silent"
          ? busy
            ? "其实已经在办了，只是没告诉你。有没有想再点一次？"
            : "点下去以后有 1.2 秒什么都不会发生，留意你自己在这段时间里想什么。"
          : mode === "ask"
            ? "六封信要点十二次。到第三封，你还读那句「归档？」吗？"
            : "六次点击，点错了随时回来。能撤销的事，不用事先问。"}
      </LabNote>
    </Lab>
  )
}
