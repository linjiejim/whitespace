import { GLIDE, Stack, T } from "./parts"
import { INK, body, meta, title } from "./look"

/** One page of an exhibition leaflet: a picture, a title, a paragraph. Only the space around them changes. */
export type Exhibit = { top: number; right: number; bottom: number; left: number; gap: number; textWidth: number; air: number }

export const exhibitBad: Exhibit = { top: 9, right: 6, bottom: 4, left: 11, gap: 6, textWidth: 1000, air: 6 }

export const PAGE = { w: 380, h: 480 }

/** A drawn picture: three hills and a moon, so no photo has to load. */
export function Hills({ h, style }: { h: number | string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden style={{ display: "block", width: "100%", height: h, ...style }}>
      <rect width="400" height="240" fill="#E9DFCB" />
      <circle cx="222" cy="66" r="30" fill="#C8553D" />
      <path d="M0 170 Q90 90 190 165 T400 140 V240 H0Z" fill="#8FA08C" />
      <path d="M0 205 Q120 130 240 200 T400 185 V240 H0Z" fill="#4F6B5C" />
      <path d="M0 232 Q100 190 220 228 T400 220 V240 H0Z" fill="#26392F" />
    </svg>
  )
}

export function ExhibitPage({ s, h = PAGE.h }: { s: Exhibit; h?: number }) {
  return (
    <div style={{ width: "100%", height: h, background: "#FCFBF8", border: "1px solid #DCD9D1", padding: `${s.top}px ${s.right}px ${s.bottom}px ${s.left}px`, overflow: "hidden", transition: GLIDE }}>
      <Stack gaps={[s.air, 4, s.gap]}>
        <div data-k="pic"><Hills h={200} /></div>
        <T k="title" s={title(24)}>山里的十二个月</T>
        <T k="meta" s={meta(13)}>版画展，4 月 3 日至 5 月 18 日</T>
        <T k="text" s={{ ...body(14), color: INK }} style={{ maxWidth: s.textWidth }}>
          作者在同一扇窗前画了一年。雪、雾、插秧、收稻，山没有动过，每个月却都像换了一座。展厅按月份排成一圈，从哪个月走进去都可以。
        </T>
      </Stack>
    </div>
  )
}

/** Share of the page the text and picture may use. */
export const inUse = (s: Exhibit) => ((PAGE.w - s.left - s.right) * (PAGE.h - s.top - s.bottom)) / (PAGE.w * PAGE.h)

/** A settings card: padding against the gaps inside it. */
export function PadCard({ pad, gap }: { pad: number; gap: number }) {
  return (
    <div style={{ background: "#FFFFFF", border: "1px solid #DCDCDC", borderRadius: 12, padding: pad }}>
      <Stack gaps={gap}>
        <T s={title(16)}>自动续订</T>
        <T s={meta(14)}>到期前三天会发短信提醒。</T>
        <T s={{ size: 14, weight: 500, color: "#FFFFFF", bg: INK, pad: [7, 14], radius: 8 }} style={{ display: "inline-block" }}>打开续订</T>
      </Stack>
    </div>
  )
}
