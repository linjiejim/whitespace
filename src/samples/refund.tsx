import { GLIDE, Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, RED, TINT, body, meta, outline, solid, title } from "./look"

/** A refund screen where only the words change. */
export type Refund = { head: string; lead: string; state: string; error: string; fine: string; yes: string; no: string }

export const refundBad: Refund = {
  head: "售后服务申请单提交页面",
  lead: "尊敬的用户，您好！为了给您提供更加优质的服务体验，请您在进行退款操作之前仔细阅读并确认以下相关信息内容。",
  state: "该订单当前处于可执行退款操作的状态",
  error: "非法输入！金额字段校验失败",
  fine: "退款将在审核通过后的若干工作日内原路返回",
  yes: "确定",
  no: "返回上一级",
}

export const refundMoves = {
  head: (s: Refund) => void (s.head = "申请退款"),
  lead: (s: Refund) => void (s.lead = "陶瓷杯，2 只，实付 96 元。"),
  state: (s: Refund) => void (s.state = "没拆封的，今天申请今天寄回"),
  error: (s: Refund) => void (s.error = "最多能退 96 元，你填了 960"),
  fine: (s: Refund) => void (s.fine = "店家收到后 1 到 3 天，钱退回你付款的那张卡"),
  yes: (s: Refund) => { s.yes = "退 96 元"; s.no = "不退了" },
}

export const wordsOf = (s: Refund) => Object.values(s).join("").replace(/[，。！、\s]/g, "").length

export function RefundPage({ s }: { s: Refund }) {
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24, transition: GLIDE }}>
      <Stack gaps={[8, 14, 16, 5, 5, 14, 18]}>
        <T k="head" s={title(20)}>{s.head}</T>
        <T k="lead" s={body(15)}>{s.lead}</T>
        <T k="state" s={{ size: 14, color: INK, bg: TINT, pad: [8, 12], radius: 8 }}>{s.state}</T>
        <T s={{ size: 14, weight: 500, color: INK }}>退多少</T>
        <div style={{ border: `1px solid ${RED}`, borderRadius: 8, padding: "8px 12px", width: 140 }}><T s={{ size: 15, color: INK }}>960</T></div>
        <T k="error" s={{ size: 13, color: RED }}>{s.error}</T>
        <T k="fine" s={{ ...meta(13), color: GREY }}>{s.fine}</T>
        <div style={{ display: "flex", gap: 8 }}>
          <T k="yes" s={solid()}>{s.yes}</T>
          <T k="no" s={outline()}>{s.no}</T>
        </div>
      </Stack>
    </div>
  )
}

/** One notice, said at five lengths. */
export const NOTICE = [
  "尊敬的各位业主，为进一步提升小区整体供水质量，优化居民用水体验，经物业服务中心研究决定，将于近期组织开展二次供水设施清洗消毒工作，届时将对部分楼栋的供水造成一定影响，请广大业主提前做好相关准备，由此给您带来的不便敬请谅解。",
  "为提升供水质量，物业将于 3 月 14 日（周六）组织清洗水箱，期间 2 至 6 号楼会暂时停水，请提前储水，不便之处敬请谅解。",
  "3 月 14 日（周六）9:00–15:00，2 至 6 号楼停水，物业要洗水箱。请提前接好水。",
  "周六 9:00–15:00 停水，提前接水。",
  "周六停水。",
]

export function NoticeCard({ text }: { text: string }) {
  return (
    <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24 }}>
      <Stack gaps={8}>
        <T s={meta(13)}>物业通知</T>
        <T s={{ size: 17, color: INK, lh: 1.7 }}>{text}</T>
      </Stack>
    </div>
  )
}
