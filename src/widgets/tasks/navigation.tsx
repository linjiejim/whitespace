import * as React from "react"
import { Check, Menu } from "lucide-react"
import { Button, ControlField, Lab, LabControls, LabNote, LabReadouts, LabStage, Readout, Redesign, Segmented, defineRedesign, trace } from "@/lab"
import { cn } from "jim-learn/kit/lib"
import { NavPage, navBad, type NavState } from "@/samples/appnav"

const def = defineRedesign<NavState>({
  title: "九个入口，换成人话",
  width: 560,
  base: navBad,
  baseNote: "想订周六的羽毛球场，该点哪个？「资源中心」「场域预约」「服务触点」，每个都像，每个都不敢点。",
  steps: [
    { title: "说人话", note: "名字换成来的人会说的词：「场域预约」变「订场地」。内部怎么叫，他不关心。", focus: ["n0", "n1", "n2"], change: (s) => void (s.words = "plain") },
    { title: "你在这", note: "正在看的那一项加底色、加粗。从搜索或链接进来的人，第一眼先找这个。", focus: ["n1"], change: (s) => void (s.here = true) },
    { title: "分成三组", note: "九个并排要挨个看；分三组，先找组再找项，每次只看三四个。", change: (s) => void (s.groups = true) },
    { title: "搬走两个", note: "「合作单位」「联系我们」多数人一年看不了一次，挪到页脚。", focus: ["foot"], change: (s) => void (s.trim = true) },
    { title: "说来路", note: "层级超过两层，加一行来路，每一段都能点回去。标题也说清楚这是什么。", focus: ["crumb", "h"], change: (s) => void (s.crumb = true) },
  ],
  render: (s) => <NavPage s={s} />,
})

export const NavRedesign = () => <Redesign def={def} show={[]} />

const PLACES = ["首页", "课程", "订场地", "通知", "我的"]
const ASKS = ["订场地", "通知", "我的", "课程"]

/** Four errands on a phone, once with the menu folded away and once with a bar of tabs. Taps and time are counted. */
export function MenuOrTabs() {
  const [kind, setKind] = React.useState<"menu" | "tabs">("menu")
  const [open, setOpen] = React.useState(false)
  const [at, setAt] = React.useState(0)
  const [taps, setTaps] = React.useState(0)
  const [here, setHere] = React.useState("首页")
  const [times, setTimes] = React.useState<{ menu?: number; tabs?: number }>({})
  const from = React.useRef(0)
  const done = at >= ASKS.length

  const restart = (k: "menu" | "tabs") => {
    setKind(k)
    setOpen(false)
    setAt(0)
    setTaps(0)
    setHere("首页")
  }
  const tap = () => {
    if (taps === 0) from.current = performance.now()
    setTaps(taps + 1)
  }
  const go = (name: string) => {
    if (done) return
    tap()
    setHere(name)
    setOpen(false)
    if (name !== ASKS[at]) return
    if (at + 1 === ASKS.length) setTimes((old) => ({ ...old, [kind]: performance.now() - from.current }))
    setAt(at + 1)
  }
  const sec = (ms?: number) => (ms === undefined ? "——" : `${(ms / 1000).toFixed(1)} 秒`)
  return (
    <Lab
      title="藏起来，还是摆出来"
      hint="照着上面的话，在小手机里依次去四个地方。两种导航各走一遍。"
      onReset={() => {
        restart("menu")
        setTimes({})
      }}
    >
      <LabControls columns={1}>
        <ControlField label="导航">
          <Segmented size="sm" aria-label="导航" value={kind} onValueChange={(k) => restart(k as "menu" | "tabs")} options={[{ value: "menu", label: "收进菜单" }, { value: "tabs", label: "底部标签栏" }]} />
        </ControlField>
      </LabControls>
      <LabStage>
        <p className="mb-3 text-center text-body" aria-live="polite">
          {done ? "走完了。" : <>第 {at + 1} 件：去「<span className="font-semibold">{ASKS[at]}</span>」</>}
        </p>
        <div className="mx-auto flex h-72 w-56 flex-col overflow-hidden rounded-xl border bg-background">
          <div className="flex h-11 shrink-0 items-center gap-2 border-b px-2">
            {kind === "menu" && (
              <Button size="icon-sm" variant="ghost" aria-label="打开菜单" aria-expanded={open} onClick={() => { if (!done) tap(); setOpen(!open) }}>
                <Menu />
              </Button>
            )}
            <span className="px-1 text-body font-medium">{here}</span>
          </div>
          <div className="relative min-h-0 flex-1">
            <div className="grid h-full place-items-center text-small text-faint-foreground">「{here}」的内容</div>
            {kind === "menu" && open && (
              <ul className="absolute inset-x-0 top-0 flex flex-col border-b bg-popover p-1 shadow-popover">
                {PLACES.map((p) => (
                  <li key={p}>
                    <button type="button" onClick={() => go(p)} className={cn("flex h-9 w-full items-center rounded-sm px-3 text-left text-body hover:bg-accent", p === here && "font-medium")}>{p}</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {kind === "tabs" && (
            <div className="grid shrink-0 grid-cols-5 border-t">
              {PLACES.map((p) => (
                <button key={p} type="button" onClick={() => go(p)} aria-current={p === here ? "page" : undefined} className={cn("h-12 text-caption", p === here ? "font-semibold text-foreground" : "text-muted-foreground")}>{p}</button>
              ))}
            </div>
          )}
        </div>
      </LabStage>
      <LabReadouts>
        <Readout label="点了" value={`${taps} 次`} />
        <Readout label="菜单走完" value={sec(times.menu)} color={trace.time} />
        <Readout label="标签栏走完" value={sec(times.tabs)} color={trace.time} />
      </LabReadouts>
      <LabNote tone={times.menu && times.tabs ? "good" : "neutral"}>
        {times.menu && times.tabs ? (
          <>
            <Check aria-hidden className="mr-1 inline size-4 align-[-2px]" />
            两种都走过了。菜单每去一处要点两次，还得记得里面有什么；标签栏点一次，去处一直摆在眼前。
          </>
        ) : kind === "menu" ? (
          "每次都要先打开，再找。没打开之前，不知道里面有什么。"
        ) : (
          "五个去处一直看得见，点一次就到。代价是底部永远少了一条地方，而且最多放五个。"
        )}
      </LabNote>
    </Lab>
  )
}
