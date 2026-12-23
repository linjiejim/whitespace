import { Readout, Redesign, Tuner, defineRedesign } from "@/lab"
import { SCREEN, ThumbPhone, TrailPage, reachOf, trailBad, trailMoves, type Hold, type Trail } from "@/samples/case-trail"

const def = defineRedesign<Trail>({
  title: "一条山路，站在路口用",
  width: SCREEN.w,
  base: trailBad,
  baseNote: "图占了近一半，要紧的数字埋在一句话里。「开始走」在右上角，单手够不着；底下五个标签这会儿一个也用不上。",
  steps: [
    { title: "图收小", note: "图从 260 到 150。它让人认出是哪条路，认出来就够了，地方让给下面。", focus: ["hero"], change: trailMoves.hero },
    { title: "数字拎出来", note: "多远、多高、多久，出发前就看这三个。从句子里拎出来，放大。", focus: ["facts"], change: trailMoves.facts },
    { title: "字放大", note: "正文 13 到 16。他站在太阳底下，还可能走着看。", focus: ["story"], change: trailMoves.size },
    { title: "先说会出事的", note: "日落时间和现在几点一比，走不完。这句话比风景要紧，放在前面。", focus: ["alert"], change: trailMoves.alert },
    { title: "先怎么去，再讲故事", note: "站在路口的人先要找到入口。故事折起来，想看再展开。", focus: ["how", "story"], change: trailMoves.order },
    { title: "主按钮到拇指边", note: "「开始走」挪到底下，又宽又高。标签栏在这一页让开，返回就能见到。", focus: ["bar"], change: trailMoves.bar },
    { title: "返回好按一点", note: "圆点从 22 放到 44，底色变实。压在图上也看得清。", focus: ["back"], change: trailMoves.back },
  ],
  render: (s) => <TrailPage s={s} />,
})

export const TrailRedesign = () => <Redesign def={def} show={[]} extra={{ label: "主按钮 / 返回键多高", read: (s) => `${s.main === "bar" ? 48 : 28} / ${s.back === "big" ? 44 : 22} px` }} />

export function ThumbLab() {
  return (
    <Tuner
      title="拇指够得到哪"
      hint="单手握着手机下半截，拇指像圆规一样转。绿的轻松，黄的要伸，红的得换手。范围是示意，手和手机都有大有小。"
      width={SCREEN.w}
      start={{ y: 0, hand: "right" as string, wide: false }}
      controls={[
        { kind: "slider", key: "y", label: "按钮放在", min: 0, max: 100, step: 5, format: (v) => (v < 20 ? "顶上" : v < 45 ? "偏上" : v < 75 ? "中间" : "底下") },
        { kind: "choice", key: "hand", label: "哪只手", options: [{ value: "right", label: "右手" }, { value: "left", label: "左手" }] },
        { kind: "switch", key: "wide", label: "按钮横跨整行" },
      ]}
      columns={2}
      extra={(v) => {
        const r = reachOf(v as Hold)
        return <Readout label="拇指要" value={r < 205 ? "轻轻一按" : r < 320 ? "伸一下" : "换只手"} />
      }}
      render={(v) => <ThumbPhone v={v as Hold} />}
      remark={(v) => {
        const r = reachOf(v as Hold)
        if (r >= 320) return { tone: "bad", text: "够不着。得换一只手，或者把手机往下滑，山路上手机就是这么摔的。" }
        if (r >= 205) return { tone: "warn", text: "伸一下能到，手会跟着松一点。偶尔用的放这里可以。" }
        if (!v.wide) return { tone: "neutral", text: v.hand === "right" ? "右手舒服。切到左手再看看。" : "离左手还是近的，但换一台更宽的手机就不一定了。" }
        return { tone: "good", text: "横跨整行，左右手都近。主按钮放底下、做宽，不用猜他是哪只手。" }
      }}
    />
  )
}
