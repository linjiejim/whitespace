import { Compare, Readout, Redesign, Tuner, defineRedesign } from "@/lab"
import { AppointmentSlip, PhotoGrid, slipBad, type Slip } from "@/samples/appointment"

const def = defineRedesign<Slip>({
  title: "一张预约单，只改距离",
  width: 360,
  base: slipBad,
  baseNote: "每行隔得一样远，每行底下还画了线。十二行字，看不出是几件事。",
  steps: [
    { title: "去掉线", note: "线画在每一行，等于哪里都没分。先拿掉，看距离自己能说清多少。", change: (s) => void (s.rules = false) },
    { title: "拉开", note: "每个小标题上面空 32。还没动别的，已经看得出是三件事。", focus: ["a", "b", "c"], change: (s) => void (s.above = 32) },
    { title: "靠拢", note: "同一件事的几行从 14 收到 6。靠得越近，越像一伙。", change: (s) => void (s.row = 6) },
    { title: "认主人", note: "小标题离下面 6、离上面 32，一看就知道它管的是下面那几行。", focus: ["a", "b", "c"], change: (s) => void (s.under = 6) },
  ],
  render: (s) => <AppointmentSlip s={s} />,
})

export const ProximityRedesign = () => <Redesign def={def} show={["gaps", "sizes", "edges"]} />

export function ProximityLab() {
  return (
    <Tuner
      title="差几倍才算两伙"
      hint="蓝色条是量出来的间距。两个滑块都拖到两头试试。"
      width={360}
      minHeight={520}
      start={{ inner: 14, outer: 14 }}
      controls={[
        { kind: "slider", key: "inner", label: "同一件事，行与行", min: 0, max: 24, step: 1 },
        { kind: "slider", key: "outer", label: "两件事之间", min: 0, max: 72, step: 2 },
      ]}
      guides="gaps"
      show={["gaps"]}
      extra={(v) => <Readout label="外面是里面的" value={v.inner ? `${(v.outer / v.inner).toFixed(1)} 倍` : "——"} />}
      render={(v) => <AppointmentSlip s={{ above: v.outer, under: v.inner, row: v.inner, rules: false }} />}
      remark={({ inner, outer }) => {
        if (outer < inner) return { tone: "bad", text: "反了：小标题离自己的内容比离别人还远，读的人会认错主人。" }
        const times = inner ? outer / inner : Infinity
        if (times < 1.5) return { tone: "warn", text: "里外差不多远，还是一整串。" }
        if (times < 2) return { tone: "warn", text: "有点意思了，但要盯着看才分得出。" }
        if (outer > 56) return { tone: "warn", text: "隔得太开，像三张不相干的单子，也白占地方。" }
        if (inner < 3) return { tone: "warn", text: "行和行快贴上了，分是分开了，读起来累。" }
        return { tone: "good", text: "扫一眼就是三件事。没有线，也没有框。" }
      }}
    />
  )
}

export function CaptionCompare() {
  return (
    <Compare
      title="这行字说的是哪张图"
      width={300}
      bad={{ title: "图注离上下两张图一样远", why: "看到「上釉」要想一下：是上面那张，还是下面那张？", children: <PhotoGrid gap={14} row={14} /> }}
      good={{ title: "图注贴着自己的图，离下一张远", why: "不用想，也不用在图注边上画箭头。", children: <PhotoGrid gap={5} row={24} /> }}
    />
  )
}
