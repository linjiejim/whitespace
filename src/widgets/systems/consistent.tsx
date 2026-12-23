import { Redesign, Sorter, defineRedesign } from "@/lab"
import { MessageSet, messageMoves, messagesBad, type Messages } from "@/samples/messages"

const def = defineRedesign<Messages>({
  title: "三条消息，不必同一个弹框",
  width: 468,
  base: messagesBad,
  baseNote: "三条消息长得一模一样：都弹出来，都叫「提示」，都要点「确定」。整齐是整齐了，删除也被顺手点掉了。",
  steps: [
    { title: "好消息轻一点", note: "保存成功不用人点头。说一句就走，留个「撤销」。", focus: ["box0"], change: messageMoves.toast },
    { title: "通知留在页面上", note: "维护通知不是问题，不用回答。放在页面顶上，不挡路。", focus: ["box1"], change: messageMoves.banner },
    { title: "危险的说清楚", note: "只有删除值得拦一下。标题写明删什么，按钮写「删除菜单」，用红色。", focus: ["box2", "o2"], change: messageMoves.danger },
  ],
  render: (s) => <MessageSet s={s} />,
})

export const ConsistentRedesign = () => <Redesign def={def} show={["colors", "sizes"]} />

export function SameOrNot() {
  return (
    <Sorter
      title="这些该一样吗"
      hint="同一个产品里的六种情形，判断该统一，还是该允许不同。"
      groups={["该一样", "可以不同"]}
      items={[
        { text: "两个页面上的「保存」按钮，一个写「保存」，一个写「提交」", group: 0, why: "做的是同一件事，就用同一个词。换个词，人会以为是另一件事。" },
        { text: "手机上用底部标签栏，电脑上用左侧菜单", group: 1, why: "导航的内容一样、名字一样就行。一个用拇指点，一个用鼠标点，位置应该跟着手走。" },
        { text: "日期有的写 3/5，有的写 3 月 5 日", group: 0, why: "同一种数据一种写法。3/5 还可能被看成 5 月 3 日。" },
        { text: "给库管看的列表行高 32，给顾客看的列表行高 56", group: 1, why: "一个每天看几百行，一个偶尔看几行。列名、排序方式、点开后的行为保持一样就够。" },
        { text: "按 Esc，有的弹框会关，有的不会", group: 0, why: "行为比长相更要一致。人会按习惯按下去，错一次就不再信了。" },
        { text: "删除一条草稿不问，删除整个账号要输入名字确认", group: 1, why: "后果差得远，步骤就该差得远。统一成都问，人会养成看也不看就点「确定」的习惯。" },
      ]}
    />
  )
}
