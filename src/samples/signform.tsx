import { GLIDE, Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, RED, meta, solid, title } from "./look"

/** Signing a child up for swimming lessons: the same questions, asked badly and then well. */
export type SignForm = {
  labels: "inside" | "above"
  cols: 1 | 2
  fields: "all" | "needed"
  inputs: "free" | "fit"
  errors: "top" | "beside"
  button: string
}

export const signBad: SignForm = { labels: "inside", cols: 2, fields: "all", inputs: "free", errors: "top", button: "提交" }

type Field = { id: string; label: string; hint?: string; need?: boolean; filled?: string; pick?: string[]; error?: string; w?: number }

const FIELDS: Field[] = [
  { id: "name", label: "孩子姓名", need: true, filled: "许知远" },
  { id: "age", label: "年龄", need: true, filled: "7", w: 90 },
  { id: "phone", label: "家长手机", need: true, filled: "1380000", error: "手机号要 11 位，现在是 7 位" },
  { id: "mail", label: "电子邮箱" },
  { id: "addr", label: "家庭住址" },
  { id: "level", label: "会游多远", need: true, pick: ["不会", "10 米", "25 米以上"] },
  { id: "from", label: "从哪里听说我们" },
  { id: "note", label: "过敏或身体情况", hint: "没有就不用填" },
]

export function fieldsOf(s: SignForm) {
  return s.fields === "all" ? FIELDS : FIELDS.filter((f) => f.need || f.id === "note")
}

export function SignFormCard({ s }: { s: SignForm }) {
  const above = s.labels === "above"
  const one = (f: Field) => {
    const wrong = !!f.error
    const beside = wrong && s.errors === "beside"
    const pick = f.pick && s.inputs === "fit"
    return (
      <div key={f.id} data-k={f.id} style={{ minWidth: 0 }}>
        {above && <T s={{ size: 14, weight: 500, color: INK }} style={{ marginBottom: 5 }}>{f.label}{!f.need && <span style={{ fontWeight: 400, color: GREY }}>（可不填）</span>}</T>}
        {pick ? (
          <div style={{ display: "flex", gap: 8 }}>
            {f.pick!.map((p, i) => <T key={p} s={{ size: 14, color: i === 1 ? PAPER : INK, bg: i === 1 ? INK : PAPER, border: i === 1 ? INK : "#B9B9B9", pad: [7, 14], radius: 8 }}>{p}</T>)}
          </div>
        ) : (
          <div style={{ border: `1px solid ${beside ? RED : "#B9B9B9"}`, borderRadius: 8, padding: "8px 12px", width: s.inputs === "fit" && f.w ? f.w : undefined, transition: GLIDE }}>
            <T s={{ size: 15, color: f.filled ? INK : "#767676" }} style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{f.filled ?? (above ? (f.hint ?? "\u00a0") : f.pick ? `${f.label}？` : f.label)}</T>
          </div>
        )}
        {beside && <T k="err" s={{ size: 13, color: RED }} style={{ marginTop: 4 }}>{f.error}</T>}
      </div>
    )
  }
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: 24 }}>
      <Stack gaps={[4, 18, 18]}>
        <T s={title(20)}>暑期游泳班报名</T>
        <T s={meta(13)}>六次课，每次 45 分钟</T>
        <div>
          {s.errors === "top" && <T k="err" s={{ size: 14, color: RED, bg: "#FDECEA", pad: [8, 12], radius: 8 }} style={{ marginBottom: 14 }}>提交失败：参数校验未通过</T>}
          <div style={{ display: "grid", gridTemplateColumns: s.cols === 2 ? "1fr 1fr" : "1fr", gap: s.cols === 2 ? 12 : 16 }}>{fieldsOf(s).map(one)}</div>
        </div>
        <T k="btn" s={solid()} style={{ display: "inline-block" }}>{s.button}</T>
      </Stack>
    </div>
  )
}
