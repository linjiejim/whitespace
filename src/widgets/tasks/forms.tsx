import * as React from "react"
import { Button, ControlField, Lab, LabControls, LabNote, LabReadouts, LabStage, Readout, Redesign, Segmented, defineRedesign } from "@/lab"
import { cn } from "jim-learn/kit/lib"
import { SignFormCard, fieldsOf, signBad, type SignForm } from "@/samples/signform"

const def = defineRedesign<SignForm>({
  title: "一张报名表，填起来快一点",
  width: 420,
  base: signBad,
  baseNote: "填过的格子只剩内容：「7」是什么？「1380000」又是什么？出错了只说「校验未通过」，不说是哪个。",
  baseSay: "填过的格子只剩内容：一个「七」，是什么？一串「一三八零零零零」，又是什么？出错了只说「校验未通过」，不说是哪个。",
  steps: [
    { title: "标签放外面", note: "标签搬到框的上面，填完还看得见。写在框里的提示，一打字就没了。", focus: ["age", "phone"], change: (s) => void (s.labels = "above") },
    { title: "少问几个", note: "邮箱、住址、从哪听说，报名用不着，先不问。八个问题剩五个。", change: (s) => void (s.fields = "needed") },
    { title: "改成一列", note: "两列要先左后右再换行，眼睛走之字。一列从上到下，不会漏。", change: (s) => void (s.cols = 1) },
    { title: "给对的控件", note: "三选一直接点，不用打字。年龄的框也只留两位数那么宽，一看就知道填什么。", focus: ["level", "age"], change: (s) => void (s.inputs = "fit") },
    { title: "错在哪说在哪", note: "报错写在那一格下面：要几位，现在几位。改完马上消失。", focus: ["err"], change: (s) => void (s.errors = "beside") },
    { title: "按钮说结果", note: "「提交」换成「报名」。点下去会发生什么，写在按钮上。", focus: ["btn"], change: (s) => void (s.button = "报名") },
  ],
  render: (s) => <SignFormCard s={s} />,
})

export const FormRedesign = () => <Redesign def={def} show={[]} extra={{ label: "要回答几个", read: (s) => `${fieldsOf(s).length} 个` }} />

type When = "typing" | "leave" | "submit"

const RULES = [
  { id: "phone", label: "手机号", mode: "numeric" as const, check: (v: string) => (/^1\d{10}$/.test(v) ? "" : v.length < 11 ? `要 11 位，现在 ${v.length} 位` : "以 1 开头的 11 位数字") },
  { id: "code", label: "邮编", mode: "numeric" as const, check: (v: string) => (/^\d{6}$/.test(v) ? "" : `要 6 位数字，现在 ${v.length} 位`) },
]

/** Type into a real form and feel when it speaks up. Counts how often it scolded an answer that wasn't finished. */
export function WhenToSpeak() {
  const [when, setWhen] = React.useState<When>("typing")
  const [v, setV] = React.useState<Record<string, string>>({ phone: "", code: "" })
  const [shown, setShown] = React.useState<Record<string, string>>({})
  const [scolds, setScolds] = React.useState(0)
  const [sent, setSent] = React.useState(false)

  const reset = (w: When = "typing") => {
    setWhen(w)
    setV({ phone: "", code: "" })
    setShown({})
    setScolds(0)
    setSent(false)
  }
  const type = (id: string, value: string) => {
    const rule = RULES.find((r) => r.id === id)!
    setSent(false)
    setV((old) => ({ ...old, [id]: value }))
    const problem = rule.check(value)
    // a shown error always goes as soon as it is fixed, whichever way it came up
    if (when === "typing" || shown[id]) setShown((old) => ({ ...old, [id]: when === "typing" || problem ? problem : "" }))
    if (when === "typing" && problem) setScolds((n) => n + 1)
  }
  const leave = (id: string) => {
    if (when !== "leave" || !v[id]) return
    setShown((old) => ({ ...old, [id]: RULES.find((r) => r.id === id)!.check(v[id]) }))
  }
  const submit = () => {
    const next = Object.fromEntries(RULES.map((r) => [r.id, r.check(v[r.id])]))
    setShown(next)
    setSent(Object.values(next).every((e) => !e))
  }
  return (
    <Lab title="什么时候开口" hint="真的填一遍：手机号和邮编随便编。三种报错时机各试一次。" onReset={() => reset()}>
      <LabControls columns={1}>
        <ControlField label="什么时候报错">
          <Segmented
            size="sm"
            aria-label="什么时候报错"
            value={when}
            onValueChange={(w) => reset(w as When)}
            options={[
              { value: "typing", label: "打一个字就查" },
              { value: "leave", label: "离开那一格再查" },
              { value: "submit", label: "点按钮才查" },
            ]}
          />
        </ControlField>
      </LabControls>
      <LabStage>
        <form
          noValidate
          className="mx-auto flex max-w-xs flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            submit()
          }}
        >
          {RULES.map((r) => (
            <div key={r.id} className="flex flex-col gap-1.5">
              <label htmlFor={`say-${r.id}`} className="text-small font-medium">{r.label}</label>
              <input
                id={`say-${r.id}`}
                inputMode={r.mode}
                autoComplete="off"
                value={v[r.id]}
                onChange={(e) => type(r.id, e.target.value)}
                onBlur={() => leave(r.id)}
                aria-invalid={!!shown[r.id]}
                aria-describedby={`say-${r.id}-error`}
                className={cn("h-(--control-lg) rounded-md border border-input bg-background px-3 text-body", shown[r.id] && "border-destructive")}
              />
              <p id={`say-${r.id}-error`} aria-live="polite" className="min-h-5 text-small text-destructive">{shown[r.id]}</p>
            </div>
          ))}
          <Button type="submit" variant="primary" className="self-start">寄给我</Button>
          <p aria-live="polite" className="min-h-5 text-small text-success">{sent ? "填好了，明天寄出。" : ""}</p>
        </form>
      </LabStage>
      <LabReadouts>
        <Readout label="没填完就被说" value={`${scolds} 次`} />
      </LabReadouts>
      <LabNote tone={when === "leave" ? "good" : "warn"}>
        {when === "typing"
          ? "刚打一个字就标红：我还没填完呢。一个 11 位的号码，要被说上十次。"
          : when === "leave"
            ? "离开那一格才说，错了马上能改，改对了立刻消失。多数格子用这种。"
            : "填的时候很清净，可是错误攒到最后一起来，得往回找。只有两三格的短表单可以这样。"}
      </LabNote>
    </Lab>
  )
}
