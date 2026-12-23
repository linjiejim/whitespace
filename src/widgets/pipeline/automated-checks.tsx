import * as React from "react"
import { Check, X } from "lucide-react"
import { Button, Lab, LabControls, LabNote, LabReadouts, Plot, LabStage, Readout, SliderField, Sorter, SwitchField, trace } from "@/lab"
import { CLEAN, DIRTY, RULES, check } from "@/samples/checker"

/** The checks run for real on whatever is in the box. */
export function CheckLab() {
  const [code, setCode] = React.useState(DIRTY)
  const [on, setOn] = React.useState(RULES.map((r) => r.id))
  const hits = check(code, on)
  const bad = new Set(hits.map((h) => h.line))
  const lines = code.split("\n")
  return (
    <Lab
      title="把这段代码改到全绿"
      hint="代码可以直接改，检查当场跑。想偷懒就点「看改好的」。"
      onReset={() => {
        setCode(DIRTY)
        setOn(RULES.map((r) => r.id))
      }}
    >
      <LabStage>
        <div className="relative grid overflow-x-auto rounded-lg border bg-background font-mono text-small leading-6">
          <pre aria-hidden className="pointer-events-none col-start-1 row-start-1 min-h-60 p-3">
            {lines.map((l, i) => (
              <div key={i} className={bad.has(i + 1) ? "bg-destructive-subtle" : undefined}>
                <span className="mr-3 inline-block w-4 select-none text-right text-faint-foreground">{i + 1}</span>
                <span className="opacity-0">{l || " "}</span>
              </div>
            ))}
          </pre>
          <textarea aria-label="要检查的代码" spellCheck={false} wrap="off" value={code} onChange={(e) => setCode(e.target.value)} rows={lines.length} className="col-start-1 row-start-1 resize-none overflow-hidden whitespace-pre bg-transparent py-3 pl-10 pr-3 font-mono text-small leading-6" />
        </div>
      </LabStage>
      <ul className="flex flex-col gap-2 px-4 py-3" aria-live="polite" aria-label="检查结果">
        {hits.length === 0 && (
          <li className="flex items-center gap-2 text-small">
            <Check aria-hidden className="size-4 text-success" />
            全部通过
          </li>
        )}
        {hits.map((h, i) => (
          <li key={i} className="flex items-start gap-2 text-small">
            <X aria-hidden className="mt-0.5 size-4 shrink-0 text-destructive" />
            <span className="min-w-0">
              <span className="font-medium">第 {h.line} 行，{RULES.find((r) => r.id === h.rule)!.label}</span>
              <code className="mx-1.5 font-mono text-caption text-muted-foreground">{h.text}</code>
              <span className="text-muted-foreground">{h.fix}</span>
            </span>
          </li>
        ))}
      </ul>
      {/* a plain grid, not LabControls: docked to the foot of a phone, six switches would cover the results they change */}
      <div className="grid gap-x-8 gap-y-3 px-4 py-3 @md:grid-cols-2">
        {RULES.map((r) => (
          <SwitchField key={r.id} label={r.label} hint={r.why} checked={on.includes(r.id)} onChange={(v) => setOn(v ? [...on, r.id] : on.filter((x) => x !== r.id))} />
        ))}
      </div>
      <LabReadouts>
        <Readout label="没过" value={`${hits.length} 处`} color={hits.length ? trace.bad : trace.good} />
      </LabReadouts>
      <div className="flex flex-wrap gap-2 px-4 py-2.5">
        <Button variant="secondary" size="sm" onClick={() => setCode(CLEAN)}>看改好的</Button>
        <Button variant="ghost" size="sm" onClick={() => setCode(DIRTY)}>换回原来的</Button>
      </div>
      <LabNote tone={hits.length ? "warn" : on.length < RULES.length ? "neutral" : "good"}>
        {hits.length ? "每一条都说了在哪、怎么改。光说「不规范」的检查，没有人愿意理。" : on.length < RULES.length ? "通过了，不过有几条检查是关着的。" : "全绿。这些毛病从此不用在评审里说了。"}
      </LabNote>
    </Lab>
  )
}

/** Old hard-coded colours under three policies over a year. */
export function RatchetLab() {
  const [start, setStart] = React.useState(300)
  const [added, setAdded] = React.useState(6)
  const [fixed, setFixed] = React.useState(4)
  const weeks = Array.from({ length: 53 }, (_, w) => w)
  const free = weeks.map((w) => [w, Math.max(0, start + (added - fixed) * w)] as [number, number])
  const locked = weeks.map((w) => [w, Math.max(0, start - fixed * w)] as [number, number])
  const top = Math.max(...free.map((p) => p[1]), start) * 1.1 || 10
  return (
    <Lab
      title="只许减，不许增"
      hint="老项目里有一堆写死的颜色。每周新冒出几个，也顺手改掉几个。"
      onReset={() => {
        setStart(300)
        setAdded(6)
        setFixed(4)
      }}
    >
      <LabStage>
        <Plot
          ariaLabel="写死的颜色还剩多少"
          height={220}
          x={{ min: 0, max: 52, label: "第几周", ticks: [0, 13, 26, 39, 52], format: String }}
          y={{ min: 0, max: top, label: "还剩", format: (v) => String(Math.round(v)) }}
          series={[
            { label: "没有检查", color: trace.bad, points: free },
            { label: "新的不让进", color: trace.good, points: locked },
          ]}
        />
      </LabStage>
      <LabControls columns={3}>
        <SliderField label="现在有" value={start} onChange={setStart} min={0} max={600} step={20} format={(v) => `${v} 处`} />
        <SliderField label="每周新冒出" value={added} onChange={setAdded} min={0} max={20} step={1} format={(v) => `${v} 处`} />
        <SliderField label="每周顺手改掉" value={fixed} onChange={setFixed} min={0} max={20} step={1} format={(v) => `${v} 处`} />
      </LabControls>
      <LabReadouts>
        <Readout label="一年后，没有检查" value={`${free[52][1]} 处`} color={trace.bad} />
        <Readout label="一年后，新的不让进" value={`${locked[52][1]} 处`} color={trace.good} />
      </LabReadouts>
      <LabNote tone={added > fixed ? "warn" : "neutral"}>
        {added === 0 ? "没有新的冒出来，两条线就重合了。检查买的正是这个。" : added > fixed ? "改得没有冒得快，越干越多。检查不用你改得更快，只是把新的挡在门外。" : "改得比冒得快，迟早也能清完。加上检查，早几个月。"}
      </LabNote>
    </Lab>
  )
}

export const CheckSorter = () => (
  <Sorter
    title="机器能盯吗"
    groups={["交给机器", "要人看"]}
    items={[
      { text: "正文和背景的对比度够不够 4.5", group: 0, why: "有公式，而且每套主题、深浅两种都能算一遍。" },
      { text: "这一页的主次对不对", group: 1, why: "要知道来的人想做什么。眯眼看一次，比什么工具都快。" },
      { text: "改了按钮，别的页面有没有跟着变样", group: 0, why: "每个页面截一张图，和上次逐像素比，不一样的挑出来给人看。" },
      { text: "报错的话有没有说清怎么改", group: 1, why: "机器查得出「非法」这种词，查不出话有没有用。" },
      { text: "图标按钮有没有名字", group: 0, why: "有没有，机器查得出。名字起得好不好，还得人看。" },
    ]}
  />
)
