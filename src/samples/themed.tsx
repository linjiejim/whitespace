import { hsl, oklch, toOklch } from "@/lab/color-math"
import { contrastOf } from "@/lab/measure"
import { Stack } from "./parts"

/** A theme worked out from three inputs: a base tint, an accent, and how strong the contrast is. */
export type ThemeInput = { hue: number; tint: number; accent: number; contrast: number; dark: boolean }

export type Theme = Record<"canvas" | "side" | "panel" | "raised" | "hover" | "selected" | "line" | "edge" | "ink" | "muted" | "faint" | "accent" | "onAccent" | "accentSoft" | "good" | "warn", string>

export function makeTheme({ hue, tint, accent, contrast, dark }: ThemeInput): Theme {
  const k = contrast / 100
  const c = (tint / 100) * 0.05
  // distance from the canvas, in lightness; more contrast opens every gap at once
  const step = (d: number, chroma = c) => oklch(Math.min(1, Math.max(0, dark ? 0.2 - 0.05 * k + d * (0.8 + 0.5 * k) : 1 - d * (0.8 + 0.5 * k))), chroma, hue)
  // `l` is the text's lightness at full contrast; less contrast pulls it toward the middle
  const text = (l: number) => oklch(dark ? 0.6 + (l - 0.6) * (0.55 + 0.45 * k) : 1 - (1 - l) * (0.62 + 0.38 * k), c * 0.6, hue)
  const main = oklch(dark ? 0.74 : 0.52, 0.17, accent)
  return {
    canvas: step(dark ? 0.02 : 0.005, c * 0.4),
    side: step(dark ? 0 : 0.035),
    panel: step(dark ? 0.045 : 0),
    raised: step(dark ? 0.08 : 0),
    hover: step(dark ? 0.09 : 0.045),
    selected: step(dark ? 0.12 : 0.07),
    line: step(dark ? 0.13 : 0.1),
    edge: step(dark ? 0.24 : 0.2),
    ink: text(dark ? 1.02 : 0.16),
    muted: text(dark ? 0.86 : 0.31),
    faint: text(dark ? 0.8 : 0.42),
    accent: main,
    onAccent: contrastOf("#FFFFFF", main) >= 4.5 ? "#FFFFFF" : "#101114",
    accentSoft: oklch(dark ? 0.32 : 0.94, 0.05, accent),
    good: oklch(dark ? 0.78 : 0.5, 0.14, 150),
    warn: oklch(dark ? 0.8 : 0.55, 0.13, 70),
  }
}

const TASKS = [
  ["ZW-41", "搬家前把书架拆掉", "warn", "周六"],
  ["ZW-38", "给新房东转押金", "good", "明天"],
  ["ZW-35", "改快递地址", "good", "3 月 20 日"],
  ["ZW-29", "问宽带能不能移机", "warn", "还没定"],
]

export function ThemedApp({ t }: { t: Theme }) {
  const row = (i: number) => ({ background: i === 1 ? t.selected : "transparent", borderBottom: `1px solid ${t.line}` })
  return (
    <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", height: 300, borderRadius: 12, overflow: "hidden", border: `1px solid ${t.edge}`, background: t.canvas, color: t.ink, transition: "background-color .2s" }}>
      <div style={{ background: t.side, borderRight: `1px solid ${t.line}`, padding: 12 }}>
        <div data-t="" style={{ fontSize: 14, fontWeight: 600, color: t.ink, padding: "4px 8px 12px" }}>搬家清单</div>
        {["收件箱", "我的事", "已完成"].map((n, i) => (
          <div key={n} data-t="" style={{ fontSize: 13, color: i === 1 ? t.ink : t.muted, background: i === 1 ? t.selected : undefined, borderRadius: 6, padding: "5px 8px" }}>{n}</div>
        ))}
      </div>
      <div style={{ padding: "14px 18px", background: t.panel }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div data-t="" style={{ fontSize: 17, fontWeight: 600, color: t.ink }}>我的事</div>
          <div data-t="" style={{ fontSize: 13, fontWeight: 500, color: t.onAccent, background: t.accent, borderRadius: 6, padding: "5px 12px" }}>加一条</div>
        </div>
        {TASKS.map(([id, name, tone, due], i) => (
          <div key={id} style={{ ...row(i), display: "flex", alignItems: "center", gap: 10, padding: "9px 8px", fontSize: 14 }}>
            <span style={{ width: 8, height: 8, borderRadius: 4, background: tone === "good" ? t.good : t.warn, flexShrink: 0 }} />
            <span data-t="" style={{ fontSize: 13, color: t.faint, width: 48 }}>{id}</span>
            <span data-t="" style={{ flex: 1, color: t.ink }}>{name}</span>
            <span data-t="" style={{ fontSize: 13, color: t.muted }}>{due}</span>
          </div>
        ))}
        <div style={{ marginTop: 14, display: "inline-flex", gap: 8, alignItems: "center", background: t.accentSoft, borderRadius: 6, padding: "6px 10px" }}>
          <span data-t="" style={{ fontSize: 13, color: t.ink }}>还有 9 天搬家</span>
        </div>
      </div>
    </div>
  )
}

const HUES = [25, 60, 100, 145, 200, 260, 310]

/** Seven hues at one "lightness", once by HSL's word and once by OKLCH's, each over the grey it turns into. */
export function LightnessRows({ l }: { l: number }) {
  const rows = [
    { name: "HSL", colors: HUES.map((h) => hsl(h, 0.8, l / 100)) },
    { name: "OKLCH", colors: HUES.map((h) => oklch(l / 100, 0.15, h)) },
  ]
  return (
    <div style={{ display: "grid", gap: 14, background: "#FFFFFF", border: "1px solid #E3E3E3", borderRadius: 12, padding: 18 }}>
      {rows.map((r) => (
        <Stack key={r.name} gaps={4}>
          <div style={{ fontSize: 13, color: "#666666" }}>{r.name}，亮度都是 {l}%</div>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${HUES.length}, 1fr)`, gap: 6 }}>
            {r.colors.map((c, i) => (
              <div key={i} style={{ borderRadius: 8, background: c, height: 58, display: "grid", placeItems: "center", color: "#FFFFFF", fontSize: 15, fontWeight: 600 }}>字</div>
            ))}
          </div>
        </Stack>
      ))}
    </div>
  )
}

/** Lowest and highest contrast of white on each row: how evenly "the same lightness" really carries white text. */
export function whiteOn(l: number) {
  const range = (colors: string[]) => {
    const c = colors.map((x) => contrastOf("#FFFFFF", x))
    return [Math.min(...c), Math.max(...c)] as const
  }
  return { hsl: range(HUES.map((h) => hsl(h, 0.8, l / 100))), oklch: range(HUES.map((h) => oklch(l / 100, 0.15, h))) }
}

/** The accent's own lightness, to say what the generator did with it. */
export const lightnessOf = (color: string) => toOklch(color).l
