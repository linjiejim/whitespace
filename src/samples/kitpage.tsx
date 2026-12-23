import { oklch } from "@/lab/color-math"
import { PAPER } from "./look"
import data from "./skins.json"
import { Stack } from "./parts"

/** The same small screen in any of jim-uiux's themes. The values come from skins.json (scripts/skins.mjs). */
export type SkinId = keyof typeof data.themes
export type SkinValues = (typeof data.themes)["default"]["light"]
export const SKINS_FROM = data.from
export const skinOf = (id: SkinId, dark: boolean): SkinValues => data.themes[id][dark ? "dark" : "light"]

const ROWS = [["春笋", "本地，今早到", "12 斤", "ok"], ["蚕豆", "带壳", "30 斤", "ok"], ["草莓", "只剩两盒", "快没了", "low"]]

export function KitPage({ t }: { t: SkinValues }) {
  const line = `${t.line} solid ${t.border}`
  const text = (size: string, color: string, weight: string | number = 400): React.CSSProperties => ({ fontSize: size, color, fontWeight: weight, lineHeight: 1.5 })
  const button = (primary: boolean): React.CSSProperties => ({
    ...text(t.body, primary ? t.onPrimary : t.foreground, t.label),
    height: t.control,
    padding: "0 14px",
    display: "inline-flex",
    alignItems: "center",
    whiteSpace: "nowrap",
    borderRadius: t.radius,
    background: primary ? t.primary : t.background,
    border: `${t.line} solid ${primary ? "transparent" : t.input}`,
    boxShadow: t.shadowControl,
  })
  const head: React.CSSProperties = { fontFamily: t.display, fontWeight: t.heading, letterSpacing: t.tracking, color: t.foreground, lineHeight: 1.35 }
  return (
    <div data-fill="" style={{ background: t.background, padding: 24, borderRadius: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <div data-t="" style={{ ...head, fontSize: 22 }}>今天的菜摊</div>
        <div style={{ display: "flex", gap: 8 }}>
          <div data-t="" data-control="" style={button(false)}>盘点</div>
          <div data-t="" data-control="" style={button(true)}>进货</div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
        {[["今天卖了", "1,280 元"], ["还剩", "9 样"]].map(([a, b]) => (
          <div key={a} data-fill="" style={{ background: t.card, border: line, borderRadius: `calc(${t.radius} * 1.5)`, padding: "12px 16px", boxShadow: t.shadowCard }}>
            <div data-t="" style={text(t.small, t.muted)}>{a}</div>
            <div data-t="" style={{ ...head, fontSize: 22 }}>{b}</div>
          </div>
        ))}
      </div>
      <Stack gaps={0}>
        {ROWS.map(([name, note, left, state]) => (
          <div key={name} style={{ display: "flex", alignItems: "center", gap: 10, minHeight: t.row, borderTop: line }}>
            <div data-t="" style={{ ...text(t.body, t.foreground), flex: 1 }}>{name}<span style={{ color: t.muted }}>　{note}</span></div>
            <div data-t="" style={text(t.small, state === "low" ? t.danger : t.success, t.label)}>{left}</div>
          </div>
        ))}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: t.row, borderTop: line }}>
          <div data-t="" style={text(t.body, t.foreground)}>收摊前提醒我</div>
          <div style={{ width: 36, height: 20, padding: 2, borderRadius: t.pill, background: t.primary }}>
            <div style={{ width: 16, height: 16, marginLeft: 16, borderRadius: t.pill, background: t.background }} />
          </div>
        </div>
      </Stack>
    </div>
  )
}

/** A button drawn from the default theme, light and dark, next to its code. */
export function TwoButtons() {
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {[false, true].map((dark) => {
        const t = skinOf("default", dark)
        return (
          <div key={String(dark)} data-fill="" style={{ background: t.background, border: `1px solid ${t.border}`, borderRadius: 10, padding: 22, display: "grid", placeItems: "center" }}>
            <div data-t="" style={{ fontSize: 14, fontWeight: 500, color: t.onPrimary, background: t.primary, height: 32, padding: "0 13px", borderRadius: 7, display: "inline-flex", alignItems: "center" }}>保存</div>
          </div>
        )
      })}
    </div>
  )
}

/** CSS with the values that ought to be names, and a few that are fine as they are. */
export function SpotCode() {
  const s = (id: string, text: string) => <span data-spot={id} style={{ borderRadius: 3, color: "#FFD9A0" }}>{text}</span>
  const rows: React.ReactNode[] = [
    ".card {",
    <>{"  "}display: {s("flex", "flex")};</>,
    <>{"  "}width: {s("full", "100%")};</>,
    <>{"  "}padding: {s("pad", "18px")};</>,
    <>{"  "}margin: {s("zero", "0")};</>,
    <>{"  "}color: {s("ink", "#2b2b2b")};</>,
    <>{"  "}background: {s("bg", "var(--card)")};</>,
    <>{"  "}border: {s("hair", "1px")} solid {s("line", "#e4e4e4")};</>,
    "}",
    <>.card .time {"{"} font-size: {s("size", "11.5px")}; {"}"}</>,
  ]
  return (
    <div style={{ background: "#16181D", borderRadius: 10, padding: "16px 20px", fontFamily: 'ui-monospace, "SF Mono", Menlo, Consolas, "PingFang SC", monospace', fontSize: 14, lineHeight: 2, color: "#D6DAE1", whiteSpace: "pre" }}>
      {rows.map((r, i) => <div key={i}>{r}</div>)}
    </div>
  )
}

const NONE = skinOf("default", false).shadowCard

/** A theme from a few knobs, starting at the default one. */
export function mix(v: { hue: number; radius: number; line: number; shadow: number; weight: number; warm: number }): SkinValues {
  const base = skinOf("default", false)
  const tint = (l: number, c: number) => oklch(l, (c * v.warm) / 100, v.hue)
  const primary = oklch(0.48, 0.15, v.hue)
  return {
    ...base,
    background: tint(0.985, 0.02),
    card: v.warm > 30 ? PAPER : tint(0.985, 0.02),
    border: tint(0.9, 0.04),
    input: tint(0.75, 0.06),
    primary,
    onPrimary: PAPER,
    radius: `${v.radius}px`,
    pill: v.radius < 3 ? `${v.radius}px` : base.pill,
    line: `${v.line}px`,
    shadowControl: v.shadow ? `0 ${v.shadow / 2}px ${v.shadow}px color-mix(in oklab, black 16%, transparent)` : NONE,
    shadowCard: v.shadow ? `0 ${v.shadow}px ${v.shadow * 2}px color-mix(in oklab, black 10%, transparent)` : NONE,
    heading: String(v.weight),
  }
}
