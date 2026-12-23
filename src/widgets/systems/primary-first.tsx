import { Readout, Redesign, Tuner, defineRedesign } from "@/lab"
import { BookingPage, ButtonRow, bookingBad, bookingMoves, type Booking } from "@/samples/project"

const def = defineRedesign<Booking>({
  title: "六个按钮，选一个主角",
  width: 440,
  base: bookingBad,
  baseNote: "六个按钮六种颜色，九条信息一样重。每一样都在喊「先看我」，看的人只好从头读起。",
  steps: [
    { title: "一个实心", note: "只有「确认预约」保留实心，其余改成描边。这一单最想让人做的就是它。", focus: ["确认预约"], change: bookingMoves.one },
    { title: "收起来", note: "打印、分享、导出、取消，一百次里用不到几次，收进「更多」。没有删掉，只是多点一下。", focus: ["more"], change: bookingMoves.fold },
    { title: "说清这是什么", note: "标题从 17 放到 24。进来的人先要知道自己在哪张单子上。", focus: ["title"], change: bookingMoves.title },
    { title: "信息分先后", note: "确认之前要看的只有四条：时间、套餐、谁拍、付了没有。单号和来源放到后面。", focus: ["all"], change: bookingMoves.facts },
  ],
  render: (s) => <BookingPage s={s} />,
})

export const PrimaryRedesign = () => <Redesign def={def} show={["colors", "sizes"]} />

export function PrimaryLab() {
  return (
    <Tuner
      title="几个实心按钮最合适"
      hint="每调一次都点一下「眯眼看」：还认得出主角吗？"
      width={440}
      minHeight={320}
      start={{ solid: 6, colors: true, fold: false }}
      controls={[
        { kind: "slider", key: "solid", label: "实心按钮", min: 0, max: 6, format: (v) => `${v} 个` },
        { kind: "switch", key: "colors", label: "每个一种颜色" },
        { kind: "switch", key: "fold", label: "不常用的收进「更多」" },
      ]}
      columns={2}
      show={["colors"]}
      extra={(v) => <Readout label="看得见的操作" value={`${v.fold ? 2 : 6} 个`} />}
      render={(v) => <ButtonRow solid={v.solid} colors={v.colors} fold={v.fold} />}
      remark={(v) => {
        const solid = Math.min(v.solid, v.fold ? 2 : 6)
        if (solid === 0) return { tone: "warn", text: "谁都不实心，也就没有主角。人会停一下，想该按哪个。" }
        if (solid === 1) return { tone: "good", text: v.fold ? "一个主角，一个配角，其余在「更多」里。扫一眼就知道下一步。" : "主角有了。旁边五个描边按钮还是占地方，试试把不常用的收起来。" }
        if (solid === 2) return { tone: "warn", text: "两个主角等于让人做选择题。真有两件同样要紧的事，才这么放。" }
        return { tone: "bad", text: `${solid} 个实心按钮${v.colors ? "，颜色还各不相同" : ""}。眯起眼只剩一排色块，分不出谁要紧。` }
      }}
    />
  )
}
