import * as React from "react"
import { Artboard, Button, Lab, LabControls, LabNote, LabReadouts, LabStage, Readout, Redesign, SliderField, Tuner, contrastOf, defineRedesign, floor1, oklch } from "@/lab"
import { PAPER } from "@/samples/look"
import { LoginCard, Swatch, loginBad, loginMoves, type Login } from "@/samples/login"

const def = defineRedesign<Login>({
  title: "一张登录卡，六处看不清",
  width: 360,
  base: loginBad,
  baseNote: "整体淡淡的，截图发出来挺好看。可是在太阳底下、在旧屏幕上、给爸妈用，一半的字就没了。",
  steps: [
    { title: "提示文字", note: "输入框里的提示从 1.5 加深到 4.8。它最容易被做淡，也最常被漏看。", focus: ["ph", "ch"], change: loginMoves.hint },
    { title: "标签和说明", note: "标签是必须读的，用近黑；说明可以灰，也要过 4.5。", focus: ["sub", "pl", "cl"], change: loginMoves.text },
    { title: "报错", note: "报错那行原来是浅红，偏偏是最不能漏看的。换成深红。", focus: ["err"], change: loginMoves.error },
    { title: "按钮和链接", note: "浅蓝底上的白字只有 1.9。把蓝压深，白字才立得住；链接用同一个蓝。", focus: ["btn", "link"], change: loginMoves.button },
    { title: "框线", note: "输入框的边原来几乎看不见，人不知道该往哪点。边框这类图形的线是 3 比 1。", focus: ["pf", "cf"], change: loginMoves.border },
  ],
  render: (s) => <LoginCard s={s} />,
})

export const ContrastRatioRedesign = () => <Redesign def={def} show={["contrast"]} extra={{ label: "输入框的边", read: (s) => `${floor1(contrastOf(s.border, PAPER))} : 1` }} />

const greyAt = (l: number) => oklch(l / 100, 0, 0)

export function RatioLab() {
  return (
    <Tuner
      title="拖到刚好看得清"
      hint="两个滑块分别是字和底的亮度。字号和粗细会改变及格线。"
      width={440}
      start={{ fg: 72, bg: 97, size: 15, bold: false }}
      controls={[
        { kind: "slider", key: "fg", label: "字的亮度", min: 0, max: 100, format: (v) => `${v}%` },
        { kind: "slider", key: "bg", label: "底的亮度", min: 0, max: 100, format: (v) => `${v}%` },
        { kind: "slider", key: "size", label: "字号", min: 12, max: 32 },
        { kind: "switch", key: "bold", label: "加粗" },
      ]}
      columns={2}
      extra={(v) => {
        const r = contrastOf(greyAt(v.fg), greyAt(v.bg))
        const large = v.size >= 24 || (v.bold && v.size >= 19)
        return (
          <>
            <Readout label="对比度" value={`${floor1(r)} : 1`} />
            <Readout label="及格线" value={large ? "3（大字）" : "4.5"} />
          </>
        )
      }}
      render={(v) => <Swatch fg={greyAt(v.fg)} bg={greyAt(v.bg)} size={v.size} weight={v.bold ? 700 : 400} />}
      remark={(v) => {
        const r = contrastOf(greyAt(v.fg), greyAt(v.bg))
        const large = v.size >= 24 || (v.bold && v.size >= 19)
        const need = large ? 3 : 4.5
        if (r < 1.3) return { tone: "bad", text: "基本消失了。" }
        if (r < need) return { tone: "bad", text: `没过 ${need}。你坐在屋里、屏幕很亮，可能觉得还行；换到太阳底下再看。` }
        if (r < 7) return { tone: "good", text: large ? "大字笔画粗，3 就算过。" : "过了 4.5。正文再往 7 走一点，长时间读更舒服。" }
        if (v.bg < 30 && r > 15) return { tone: "neutral", text: "过得很宽裕。深底上的纯白字会有点晃，不少深色主题把字压到 90% 左右的亮度。" }
        return { tone: "good", text: "超过 7，是更严的一档，正文用它很稳。" }
      }}
    />
  )
}

/* ---------- guess the ratio ---------- */

const ROUNDS = [
  { fg: "l45", bg: "l100" },
  { fg: "l78", bg: "l98" },
  { fg: "l100", bg: "l70" },
  { fg: "l55", bg: "l20" },
  { fg: "l30", bg: "l80" },
] as const
const at = (s: string) => greyAt(Number(s.slice(1)))

export function RatioGuess() {
  const [round, setRound] = React.useState(0)
  const [guess, setGuess] = React.useState(8)
  const [log, setLog] = React.useState<{ guess: number; real: number }[]>([])
  const shown = log.length > round
  const done = shown && round === ROUNDS.length - 1
  const { fg, bg } = ROUNDS[round]
  const real = contrastOf(at(fg), at(bg))
  const call = (g: number) => (g >= 4.5) === (real >= 4.5)
  return (
    <Lab
      title="猜对比度"
      hint="五组字和底。先凭眼睛猜，再看算出来的数。"
      onReset={() => {
        setRound(0)
        setGuess(8)
        setLog([])
      }}
    >
      <LabStage>
        <Artboard width={440} label="一行字">
          <Swatch fg={at(fg)} bg={at(bg)} size={16} weight={400} />
        </Artboard>
      </LabStage>
      <LabControls columns={1}>
        <SliderField label={`第 ${round + 1} 组，我猜`} value={guess} onChange={setGuess} min={1} max={21} step={0.5} format={(v) => `${v.toFixed(1)} : 1`} disabled={shown} />
      </LabControls>
      <div className="flex gap-2 px-4 py-3">
        {!shown ? (
          <Button variant="primary" onClick={() => setLog([...log, { guess, real }])}>看答案</Button>
        ) : !done ? (
          <Button variant="secondary" onClick={() => { setRound(round + 1); setGuess(8) }}>下一组</Button>
        ) : null}
      </div>
      <LabReadouts>
        <Readout label="算出来" value={shown ? `${floor1(real)} : 1` : "——"} />
        <Readout label="过没过 4.5" value={shown ? (real >= 4.5 ? "过了" : "没过") : "——"} />
        <Readout label="过不过猜对" value={`${log.filter((l) => l.guess >= 4.5 === l.real >= 4.5).length} / ${log.length}`} />
      </LabReadouts>
      <LabNote tone={shown ? (call(log[round].guess) ? "good" : "warn") : "neutral"}>
        {done
          ? "眼睛会习惯，屏幕亮度也不一样，所以这件事别靠感觉，让工具算。"
          : shown
            ? call(log[round].guess)
              ? "过不过判断对了。"
              : "过不过判断错了。中间调的灰最容易骗人。"
            : "1 是完全看不见，21 是纯黑对纯白。"}
      </LabNote>
    </Lab>
  )
}
