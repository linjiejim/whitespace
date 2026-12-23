import { Redesign, Spot, defineRedesign } from "@/lab"
import { MemberPage, PlanCards, memberNames, plansBad, plansMoves, type Plans } from "@/samples/plans"

const def = defineRedesign<Plans>({
  title: "三张课程卡，认成一家人",
  width: 640,
  base: plansBad,
  baseNote: "单看每一张都说得过去。放在一起，三种标题、三种按钮，像从三个网站剪下来的。",
  steps: [
    { title: "标题", note: "三个标题用同一个字号、粗细、颜色，说明文字也一样。先统一字，最见效。", focus: ["title0", "title1", "title2"], change: plansMoves.titles },
    { title: "标记", note: "方块的大小和圆角统一。底色可以各不相同：它们的作用就是把三门课区分开。", focus: ["mark0", "mark1", "mark2"], change: plansMoves.marks },
    { title: "按钮", note: "做的是同一件事，就用同一种样子、同一个词。原来写了三种说法。", focus: ["btn0", "btn1", "btn2"], change: plansMoves.buttons },
    { title: "卡片", note: "底色、边框、圆角、内边距、对齐都收成一套。现在它们一看就是并列的三样东西。", change: plansMoves.boxes },
    { title: "留一处不同", note: "都一样了，不一样的那个才显眼。只给想主推的那门课换实心按钮和蓝边。", focus: ["btn1"], change: plansMoves.one },
  ],
  render: (s) => <PlanCards s={s} />,
})

export const RepetitionRedesign = () => <Redesign def={def} show={["sizes", "colors", "edges"]} />

export function MemberSpot() {
  return (
    <Spot
      title="找出五处不一样"
      hint="这页成员列表里，有五样东西和它的同类不一致。点出来。"
      width={460}
      names={memberNames}
      faults={[
        { at: "b-avatar", title: "头像是方的", why: "别人都是圆的。看的人会猜：方头像是不是代表什么？" },
        { at: "h2", title: "「店员」不像小标题", why: "它和「管理员」是同一级，字号、粗细、颜色却都不同，看着像一行说明。" },
        { at: "c-date", title: "日期换了写法", why: "别的都是 2026-03-02 这种，这一个写成「4 月 1 号」。上下没法比先后。" },
        { at: "d-action", title: "「删掉」和「移除」", why: "同一个操作两个词，会让人以为是两种后果：一个是移出店铺，一个是把人删掉。" },
        { at: "e-action", title: "按钮长得不一样", why: "灰底、大圆角，看着像已经按过了，或者不能按。" },
      ]}
    >
      <MemberPage />
    </Spot>
  )
}
