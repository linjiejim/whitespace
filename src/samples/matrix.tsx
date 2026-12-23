import { GREY, INK, LINE, PAPER, RED } from "./look"

export const KINDS = ["主要", "次要", "只有字", "危险"] as const
export const BSIZES = ["小", "中", "大"] as const
export const STATES = ["平时", "指着", "按下", "焦点", "停用", "正在做"] as const

/** One button in one kind, size and state. `dark` flips the ground. */
export function Cell({ kind, size, state, dark }: { kind: number; size: number; state: number; dark: boolean }) {
  const h = [28, 32, 40][size]
  const ink = dark ? "#EDEDED" : INK
  const ground = dark ? "#17181A" : PAPER
  const fill = kind === 0 ? ink : kind === 3 ? (dark ? "#F2857B" : RED) : "transparent"
  const on = kind === 0 || kind === 3 ? ground : ink
  const shade = [0, 0.1, 0.2, 0, 0, 0][state]
  return (
    <div
      style={{
        height: h, padding: `0 ${[10, 13, 18][size]}px`, borderRadius: 8, display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap",
        fontSize: [13, 14, 15][size], fontWeight: 500, color: on, opacity: state === 4 ? 0.45 : 1,
        background: fill === "transparent" ? (shade ? `rgba(${dark ? "255,255,255" : "0,0,0"},${shade * 0.6})` : "transparent") : shade ? `color-mix(in oklab, ${fill} ${100 - shade * 100}%, ${ground})` : fill,
        border: `1px solid ${kind === 1 ? (dark ? "#4A4D52" : "#C9C9C9") : "transparent"}`,
        outline: state === 3 ? `2px solid ${ink}` : undefined, outlineOffset: 2,
      }}
    >
      {state === 5 && <span style={{ width: 12, height: 12, borderRadius: 6, border: `2px solid ${on}`, borderTopColor: "transparent" }} />}
      保存
    </div>
  )
}

export function Matrix({ kinds, sizes, states, dark }: { kinds: number; sizes: number; states: number; dark: boolean }) {
  const sets = dark ? [false, true] : [false]
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {sets.map((d) => (
        <div key={String(d)} style={{ background: d ? "#17181A" : PAPER, border: `1px solid ${d ? "#17181A" : LINE}`, borderRadius: 12, padding: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${states}, 1fr)`, gap: "8px 6px" }}>
            {STATES.slice(0, states).map((s) => <div key={s} style={{ fontSize: 12, color: d ? "#A6A9AE" : GREY }}>{s}</div>)}
            {KINDS.slice(0, kinds).flatMap((_, k) => BSIZES.slice(0, sizes).flatMap((_, z) => STATES.slice(0, states).map((_, s) => <div key={`${k}${z}${s}`} style={{ minHeight: 40, display: "flex", alignItems: "center" }}><Cell kind={k} size={sizes === 1 ? 1 : z} state={s} dark={d} /></div>)))}
          </div>
        </div>
      ))}
    </div>
  )
}

const code = (text: string): [string, boolean?][] => text.trim().split("\n").map((l) => (l.startsWith("*") ? [l.slice(1), true] : [l]))

export type Variants = { code: [string, boolean?][]; rules: number }

/** Four kinds, three sizes, five states: written out one by one, then as independent parts. */
export const VARIANTS: Record<"flat" | "base" | "axes" | "states" | "types", Variants> = {
  flat: { rules: 60, code: code(`
.btn-primary-sm { … }
.btn-primary-sm:hover { … }
.btn-primary-sm:disabled { … }
.btn-primary-md { … }
.btn-primary-md:hover { … }
.btn-secondary-sm { … }
.btn-danger-lg-loading { … }
/* 还有五十多条 */`) },
  base: { rules: 61, code: code(`
*const base = "inline-flex items-center gap-1.5
*  rounded-md font-medium whitespace-nowrap"

.btn-primary-sm { … }
.btn-primary-sm:hover { … }
/* 还有五十多条，每条短了一截 */`) },
  axes: { rules: 8, code: code(`
const base = "inline-flex items-center …"

*const variant = {
*  primary: "bg-primary text-primary-foreground",
*  secondary: "border border-input bg-background",
*  ghost: "",
*  destructive: "bg-destructive text-background",
*}
*const size = {
*  sm: "h-(--control-sm) px-2.5",
*  md: "h-(--control-md) px-3",
*  lg: "h-(--control-lg) px-4",
*}`) },
  states: { rules: 9, code: code(`
*const base = "inline-flex items-center …
*  disabled:opacity-(--disabled-opacity)"

const variant = {
*  primary: "bg-primary hover:bg-primary-hover",
*  ghost: "hover:bg-accent active:bg-pressed",
  …
}
const size = { sm: …, md: …, lg: … }

*// 焦点环全站一条规则，不在这里写`) },
  types: { rules: 9, code: code(`
*export const buttonVariants = cva(base, {
*  variants: { variant, size },
*  defaultVariants: {
*    variant: "secondary", size: "md",
*  },
*})

*// 写错名字，编辑器马上划红线
*<Button variant="primry" />`) },
}
