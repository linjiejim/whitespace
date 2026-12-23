import { Readout, Redesign, Tuner, contrastOf, defineRedesign, floor1 } from "@/lab"
import { CalloutCard, RADIX_BLUE, Scale, calloutBad, type Callout } from "@/samples/callout"
import { PAPER } from "@/samples/look"

const B = (step: number) => RADIX_BLUE[step - 1]

const def = defineRedesign<Callout>({
  title: "七个蓝，各就各位",
  width: 400,
  base: calloutBad,
  baseNote: "提示框里七处用了七个蓝，都是当场挑的。底色抢眼，字反而看不清。",
  steps: [
    { title: "底色", note: "底是用来垫字的，换成最浅的一档，第 2 级。", focus: ["box"], change: (s) => void (s.bg = B(2)) },
    { title: "边框", note: "边框只要让人看出范围，第 6 级就够。原来那圈比字还亮。", focus: ["box"], change: (s) => void (s.border = B(6)) },
    { title: "文字", note: "文字用最深的两级：正文第 12 级，链接第 11 级。两处的对比度都过了 4.5。", focus: ["text", "link"], change: (s) => { s.text = B(12); s.link = B(11) } },
    { title: "小标签", note: "小标签垫第 4 级，字也用第 12 级，比框底深一点点就分得开。", focus: ["chip"], change: (s) => { s.chip = B(4); s.chipText = B(12) } },
    { title: "实心", note: "实心色块只留给按钮。这里取第 11 级，白字压上去刚好过 4.5。", focus: ["btn"], change: (s) => void (s.button = B(11)) },
  ],
  render: (s) => <CalloutCard c={s} />,
})

export const RolesRedesign = () => <Redesign def={def} show={["contrast", "colors"]} />

export function RolesLab() {
  return (
    <Tuner
      title="把每样东西放到对的一级"
      hint="上面一排是 Radix 的蓝，从 1 到 12。四个滑块决定提示框的四个部分各用第几级。"
      width={460}
      minHeight={400}
      start={{ bg: 7, border: 10, text: 8, button: 6 }}
      controls={(["bg", "border", "text", "button"] as const).map((key, i) => ({ kind: "slider" as const, key, label: ["底色", "边框", "文字", "按钮"][i], min: 1, max: 12, format: (v: number) => `第 ${v} 级` }))}
      columns={2}
      extra={(v) => (
        <>
          <Readout label="字和底" value={`${floor1(contrastOf(B(v.text), B(v.bg)))} : 1`} />
          <Readout label="白字和按钮" value={`${floor1(contrastOf(PAPER, B(v.button)))} : 1`} />
        </>
      )}
      render={(v) => {
        const on: Record<number, string[]> = {}
        for (const [name, step] of [["底", v.bg], ["边", v.border], ["字", v.text], ["钮", v.button]] as const) (on[step] ??= []).push(name)
        return (
          <>
            <Scale colors={RADIX_BLUE} on={on} />
            <CalloutCard c={{ bg: B(v.bg), border: B(v.border), text: B(v.text), link: B(v.text), button: B(v.button), chip: B(Math.min(12, v.bg + 2)), chipText: B(12) }} />
          </>
        )
      }}
      remark={(v) => {
        const text = contrastOf(B(v.text), B(v.bg))
        if (text < 4.5) return { tone: "bad", text: `字和底的对比度只有 ${floor1(text)}，不到 4.5。文字往 11、12 级走，底色往 2、3 级走。` }
        if (v.bg > 5) return { tone: "warn", text: "底色太重。一整块鲜蓝会先被看到，提示就变成了主角。" }
        if (v.border < 5) return { tone: "warn", text: "边框快和底色一样浅了，框的范围看不出来。" }
        if (v.border > 8) return { tone: "warn", text: "边框比里面的字还抢眼。6 到 8 级足够说明「这里有一圈」。" }
        if (v.button < 9) return { tone: "bad", text: `按钮太浅，白字压不住，只有 ${floor1(contrastOf(PAPER, B(v.button)))}。实心色块从第 9 级开始。` }
        return { tone: "good", text: v.button < 11 ? "各就各位。按钮用第 9、10 级最鲜，不过白字的对比度不到 4.5，差在哪里后面「看得清」那节再说。" : "各就各位：浅的垫底，中间的画线，深的写字。" }
      }}
    />
  )
}
