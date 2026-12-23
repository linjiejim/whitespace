import { Readout, Redesign, Sorter, Tuner, defineRedesign, trace } from "@/lab"
import { NOTICE, NoticeCard, RefundPage, refundBad, refundMoves, wordsOf, type Refund } from "@/samples/refund"

const def = defineRedesign<Refund>({
  title: "版面一点没动，只改字",
  width: 400,
  base: refundBad,
  baseNote: "句句都客气，句句都没说清：退的是什么？能退多少？什么时候到账？点「确定」会怎样？",
  steps: [
    { title: "标题说事", note: "「售后服务申请单提交页面」变成「申请退款」。他来做什么，标题就写什么。", focus: ["head"], change: refundMoves.head },
    { title: "客套换成事实", note: "三十多个字的问候，换成退的是什么、付了多少。这才是他要核对的。", focus: ["lead"], change: refundMoves.lead },
    { title: "说人话", note: "「可执行退款操作的状态」是系统的话。换成他能照着做的一句。", focus: ["state"], change: refundMoves.state },
    { title: "报错给出路", note: "「非法输入」像在指责人。改成最多能退多少、他填了多少，一看就知道多打了个零。", focus: ["error"], change: refundMoves.error },
    { title: "把话说死", note: "「若干工作日」等于没说。写清楚几天、从什么时候算、退到哪。", focus: ["fine"], change: refundMoves.fine },
    { title: "按钮写结果", note: "「确定」换成「退 96 元」。只看按钮，也知道按下去会怎样。", focus: ["yes", "no"], change: refundMoves.yes },
  ],
  render: (s) => <RefundPage s={s} />,
})

export const WritingRedesign = () => <Redesign def={def} show={[]} extra={{ label: "一共多少字", read: (s) => `${wordsOf(s)} 个` }} />

const SAYS = [
  "一百来个字，要紧的只有「哪天」和「几号楼」，偏偏一个都没说。",
  "日期和楼号有了，可是夹在中间，要读完才捞得出来。",
  "先说什么时候、哪里、什么事，再说要做什么。站在电梯里扫一眼就够。",
  "更短了，可是 1 号楼的人也去接水了。",
  "短过头了：哪个周六？停多久？人只好打电话问。",
]

export function LengthLab() {
  return (
    <Tuner
      title="一张通知，写多长"
      hint="从最长拖到最短，找一找最短又没丢东西的那一档。"
      width={440}
      minHeight={250}
      start={{ step: 1 }}
      controls={[{ kind: "slider", key: "step", label: "删到第几稿", min: 1, max: 5, format: (v) => `第 ${v} 稿` }]}
      columns={1}
      extra={(v) => {
        const n = NOTICE[v.step - 1].replace(/[，。、（）\s]/g, "").length
        return (
          <>
            <Readout label="字数" value={`${n} 个`} />
            <Readout label="读完大约" value={`${Math.max(1, Math.round(n / 6))} 秒`} sub="按每秒 6 个字算" color={trace.time} />
          </>
        )
      }}
      render={(v) => <NoticeCard text={NOTICE[v.step - 1]} />}
      remark={(v) => ({ tone: v.step === 3 ? "good" : v.step === 1 || v.step === 5 ? "bad" : "warn", text: SAYS[v.step - 1] })}
    />
  )
}

export const WordSorter = () => (
  <Sorter
    title="这句能不能用"
    groups={["能用", "要改"]}
    items={[
      { text: "按钮：「提交」", group: 1, why: "提交之后呢？写结果：「寄出申请」「发布文章」。" },
      { text: "「密码至少 8 位，还差 3 位」", group: 0, why: "说清规则，也说清还差多少，照着补就行。" },
      { text: "「抱歉，系统异常，错误码 E1042」", group: 1, why: "人能做的事一件没写。先说「没存上，再试一次」，编号放最后给客服看。" },
      { text: "「删除后找不回来」", group: 0, why: "六七个字，把后果说死了。比「请谨慎操作」有用得多。" },
      { text: "「加载更多精彩内容」", group: 1, why: "精不精彩由人说了算。写「再看 20 条」，他知道会得到什么。" },
      { text: "「已保存」", group: 0, why: "好消息越短越好。" },
    ]}
  />
)
