import { GLIDE, T } from "./parts"
import { GREY, INK, LINE, PAPER, RED } from "./look"

/** A podcast player's row of controls: what is drawn, and the area a finger can hit. */
export type Player = { hit: number; gap: number; apart: boolean; big: boolean; show: boolean; labels: boolean }

export const playerBad: Player = { hit: 18, gap: 4, apart: false, big: false, show: true, labels: false }

type Icon = "back" | "play" | "next" | "speed" | "share" | "trash"
const PATHS: Record<Icon, React.ReactNode> = {
  back: <><path d="M11 6 5 12l6 6" /><path d="M19 6l-6 6 6 6" /></>,
  play: <path d="M7 5v14l12-7z" fill="currentColor" />,
  next: <><path d="M13 6l6 6-6 6" /><path d="M5 6l6 6-6 6" /></>,
  speed: <><circle cx="12" cy="13" r="7" /><path d="M12 13l3-3M12 3v2" /></>,
  share: <><path d="M12 15V4M8 8l4-4 4 4" /><path d="M5 13v6h14v-6" /></>,
  trash: <><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" /></>,
}
const NAMES: Record<Icon, string> = { back: "后退", play: "播放", next: "快进", speed: "倍速", share: "分享", trash: "删除" }

const Glyph = ({ name, size = 18, color = INK }: { name: Icon; size?: number; color?: string }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ color, display: "block" }}>{PATHS[name]}</svg>
)

export function PlayerCard({ s }: { s: Player }) {
  const button = (name: Icon) => {
    const main = s.big && name === "play"
    const size = main ? 56 : s.hit
    return (
      <div key={name} style={{ textAlign: "center" }}>
        <div data-k={name} style={{ position: "relative", width: size, height: size, display: "grid", placeItems: "center", borderRadius: main ? 28 : 8, background: main ? INK : "transparent", boxShadow: s.show && !main ? "inset 0 0 0 1px rgba(29,78,216,.55)" : undefined, backgroundImage: s.show && !main ? "linear-gradient(rgba(29,78,216,.1), rgba(29,78,216,.1))" : undefined, transition: GLIDE }}>
          <Glyph name={name} size={main ? 24 : 18} color={main ? PAPER : name === "trash" && s.apart ? RED : INK} />
        </div>
        {s.labels && <T s={{ size: 12, color: GREY }}>{NAMES[name]}</T>}
      </div>
    )
  }
  const row = (names: Icon[]) => <div style={{ display: "flex", alignItems: "center", gap: s.gap }}>{names.map(button)}</div>
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 14, padding: 20 }}>
      <T s={{ size: 17, weight: 600, color: INK }}>第 48 期，修了四十年钟表的人</T>
      <T s={{ size: 13, color: GREY }} style={{ marginTop: 2 }}>还剩 32 分钟</T>
      <div style={{ height: 4, borderRadius: 2, background: LINE, margin: "14px 0 16px" }}><div style={{ width: "38%", height: 4, borderRadius: 2, background: INK }} /></div>
      {s.apart ? (
        <>
          <div style={{ display: "flex", justifyContent: "center" }}>{row(["back", "play", "next"])}</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, paddingTop: 12, borderTop: `1px solid ${LINE}` }}>
            {row(["speed", "share"])}
            {row(["trash"])}
          </div>
        </>
      ) : (
        row(["back", "play", "next", "speed", "share", "trash"])
      )}
    </div>
  )
}
