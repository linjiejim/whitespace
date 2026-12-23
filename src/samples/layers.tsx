import { hsl, toOklch } from "@/lab/color-math"
import { Stack } from "./parts"

/** Three layers of one app: page, card, menu. How they are told apart, in light and in dark. */
export type Layers = { page: string; card: string; menu: string; line: string; lineOn: boolean; shadow: string; menuShadow: string; ink: string; muted: string; accent: string; onAccent: string }

export const layersInverted: Layers = {
  page: "#000000",
  card: "#000000",
  menu: "#000000",
  line: "#000000",
  lineOn: false,
  shadow: "0 2px 8px rgba(0,0,0,.12)",
  menuShadow: "0 8px 24px rgba(0,0,0,.18)",
  ink: "#FFFFFF",
  muted: "#999999",
  accent: "#0B4FD0",
  onAccent: "#FFFFFF",
}

export const layerMoves = {
  page: (s: Layers) => Object.assign(s, { page: "#141517", card: "#141517", menu: "#141517" }),
  raise: (s: Layers) => Object.assign(s, { card: "#1E2023", menu: "#2A2D31" }),
  text: (s: Layers) => Object.assign(s, { ink: "#E8E8E6", muted: "#A6A9AE" }),
  accent: (s: Layers) => Object.assign(s, { accent: "#86B2FF", onAccent: "#0E1420" }),
  line: (s: Layers) => Object.assign(s, { line: "#3A3E44", lineOn: true, menuShadow: "0 8px 24px rgba(0,0,0,.5)" }),
}

export function LayersApp({ s }: { s: Layers }) {
  const glide = "background-color .5s, color .5s, border-color .5s, box-shadow .5s"
  const border = `1px solid ${s.lineOn ? s.line : "transparent"}`
  const text = (size: number, color: string, weight = 400): React.CSSProperties => ({ fontSize: size, color, fontWeight: weight, lineHeight: 1.5, transition: glide })
  return (
    <div data-fill="" style={{ position: "relative", background: s.page, padding: 24, height: 330, borderRadius: 12, transition: glide, overflow: "hidden" }}>
      <div data-t="" style={{ ...text(18, s.ink, 600), marginBottom: 14 }}>阳台上的盆栽</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[["薄荷", "昨天浇过，后天再浇"], ["栀子", "叶子有点黄，加点酸"], ["番茄", "结了四个小果"], ["空盆", "周末去花市"]].map(([a, b], i) => (
          <div key={i} data-fill="" style={{ background: s.card, border, boxShadow: s.shadow, borderRadius: 10, padding: 14, transition: glide }}>
            <Stack gaps={2}>
              <div data-t="" style={text(15, s.ink, 500)}>{a}</div>
              <div data-t="" style={text(13, s.muted)}>{b}</div>
            </Stack>
          </div>
        ))}
      </div>
      <div data-t="" style={{ ...text(14, s.onAccent, 500), display: "inline-block", background: s.accent, padding: "7px 16px", borderRadius: 8, marginTop: 18 }}>加一盆</div>
      <div data-fill="" style={{ position: "absolute", right: 40, top: 92, width: 150, background: s.menu, border, boxShadow: s.menuShadow, borderRadius: 10, padding: 6, transition: glide }}>
        {["记一次浇水", "换盆提醒", "拍张照片"].map((t) => <div key={t} data-t="" style={{ ...text(14, s.ink), padding: "6px 10px" }}>{t}</div>)}
      </div>
    </div>
  )
}

/** Layers from switches: which means are on, how strong, light or dark. */
export function layersFrom(v: { line: boolean; tone: boolean; shadow: boolean; strength: number; dark: boolean }): Layers {
  const k = v.strength / 100
  if (v.dark) {
    const g = (l: number) => hsl(220, 0.06, l)
    return {
      page: g(0.085),
      card: v.tone ? g(0.085 + 0.09 * k) : g(0.085),
      menu: v.tone ? g(0.085 + 0.18 * k) : g(0.085),
      line: g(0.085 + 0.36 * k),
      lineOn: v.line,
      shadow: v.shadow ? `0 2px 10px rgba(0,0,0,${(0.8 * k).toFixed(2)})` : "none",
      menuShadow: v.shadow ? `0 10px 28px rgba(0,0,0,${(0.95 * k).toFixed(2)})` : "none",
      ink: "#E8E8E6",
      muted: "#A6A9AE",
      accent: "#86B2FF",
      onAccent: "#0E1420",
    }
  }
  const page = v.tone ? hsl(220, 0.1, 1 - 0.11 * k) : "#FFFFFF"
  return {
    page,
    card: "#FFFFFF",
    menu: "#FFFFFF",
    line: hsl(220, 0.08, 1 - 0.42 * k),
    lineOn: v.line,
    shadow: v.shadow ? `0 2px 8px rgba(20,30,50,${(0.22 * k).toFixed(2)})` : "none",
    menuShadow: v.shadow ? `0 10px 28px rgba(20,30,50,${(0.4 * k).toFixed(2)})` : "none",
    ink: "#1A1A1A",
    muted: "#5F6672",
    accent: "#1666C5",
    onAccent: "#FFFFFF",
  }
}

/** How light the page, a card and the menu are, on the scale the eye agrees with. */
export const lights = (s: Layers) => [s.page, s.card, s.menu].map((c) => Math.round(toOklch(c).l * 100)).join(" / ")
