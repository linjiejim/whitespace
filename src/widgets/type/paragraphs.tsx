import { Compare, Readout, Redesign, Tuner, defineRedesign } from "@/lab"
import { GuidePage, guideBad, type Guide } from "@/samples/guidebook"

const def = defineRedesign<Guide>({
  title: "一页攻略，分出段来",
  width: 420,
  base: guideBad,
  baseNote: "每一处都隔 16：标题上面、下面、段和段之间。标题悬在两段中间，要读了才知道它管谁。",
  steps: [
    { title: "标题往下靠", note: "标题离下面的正文从 16 收到 4。它是下面这段的帽子，就该戴在头上。", focus: ["h0", "h1"], change: (s) => void (s.below = 4) },
    { title: "上面拉开", note: "标题上面从 16 放到 32。上远下近，不用读就知道它领着谁。", focus: ["h0", "h1"], change: (s) => void (s.above = 32) },
    { title: "二选一", note: "段首空两格和段间空一行，都是在说「换段了」。说一遍就够，这里留空行、去掉缩进。", focus: ["p00", "p01"], change: (s) => { s.indent = false; s.para = 10 } },
    { title: "线退场", note: "距离已经把两部分分开，标题下面的线没活干了。标题放大一点，从 16 到 18。", focus: ["h0", "h1"], change: (s) => { s.rule = false; s.headSize = 18 } },
  ],
  render: (s) => <GuidePage s={s} />,
})

export const ParagraphRedesign = () => <Redesign def={def} guides="gaps" show={["gaps"]} />

export function HeadingLab() {
  return (
    <Tuner
      title="标题该靠着谁"
      hint="蓝色条是量出来的距离。先把上下调成一样，再把它们拉开。"
      width={420}
      minHeight={520}
      start={{ above: 20, below: 20, para: 10, indent: false }}
      controls={[
        { kind: "slider", key: "above", label: "标题上面", min: 0, max: 64, step: 2 },
        { kind: "slider", key: "below", label: "标题下面", min: 0, max: 40, step: 2 },
        { kind: "slider", key: "para", label: "段和段之间", min: 0, max: 32, step: 2 },
        { kind: "switch", key: "indent", label: "段首空两格" },
      ]}
      columns={2}
      guides="gaps"
      show={["gaps"]}
      extra={(v) => <Readout label="上面是下面的" value={v.below ? `${(v.above / v.below).toFixed(1)} 倍` : "——"} />}
      render={(v) => <GuidePage s={{ ...v, headSize: 18, rule: false, lh: 1.7 }} />}
      remark={(v) => {
        if (v.below > v.above) return { tone: "bad", text: "反了：标题贴着上一段，像上一段的最后一句。" }
        if (v.above < v.below * 1.5) return { tone: "warn", text: "上下差不多，标题悬在中间，不知道归谁。" }
        if (v.para > v.above) return { tone: "bad", text: "段和段之间比标题上面还宽，一节里面反而散得更开。" }
        if (v.below > v.para + 6) return { tone: "warn", text: "标题离正文比段和段还远，它和自己的内容脱节了。" }
        if (v.para < 4 && !v.indent) return { tone: "warn", text: "段和段几乎没有间隔，也没有缩进，看不出在哪换段。" }
        if (v.para >= 8 && v.indent) return { tone: "neutral", text: "缩进和空行同时用，说了两遍「换段了」。去掉一个会更干净。" }
        return { tone: "good", text: "上远下近，一眼两节。眯起眼也分得出。" }
      }}
    />
  )
}

export const IndentCompare = () => (
  <Compare
    title="换段的两种说法，挑一种"
    width={320}
    bad={{ title: "又空两格，又空一行", why: "左边线一会儿齐一会儿缩，段和段还隔得远，看着松散。", children: <GuidePage s={{ above: 24, below: 4, para: 18, indent: true, headSize: 17, rule: false, lh: 1.7 }} /> }}
    good={{ title: "只空两格，段间不留空", why: "书里常用。段落连成一片，适合一口气读下去的长文。", children: <GuidePage s={{ above: 24, below: 4, para: 0, indent: true, headSize: 17, rule: false, lh: 1.7 }} /> }}
  />
)
