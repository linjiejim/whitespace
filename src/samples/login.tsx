import { GLIDE, Stack, T } from "./parts"
import { LINE, PAPER, RED } from "./look"

/** A sign-in card whose colours are all a little too polite. */
export type Login = { sub: string; label: string; hint: string; border: string; link: string; btnBg: string; btnInk: string; error: string; btnSize: number }

export const loginBad: Login = { sub: "#B4B8C0", label: "#9AA0AA", hint: "#CDD1D8", border: "#EEF0F3", link: "#8AB8FF", btnBg: "#7CC4FF", btnInk: "#FFFFFF", error: "#FF9A8F", btnSize: 15 }

export function LoginCard({ s }: { s: Login }) {
  const field = (k: string, label: string, hint: string, bad?: boolean) => (
    <Stack gaps={5}>
      <T k={`${k}l`} s={{ size: 14, color: s.label }}>{label}</T>
      <div data-k={`${k}f`} style={{ border: `1px solid ${bad ? s.error : s.border}`, borderRadius: 8, padding: "9px 12px", transition: GLIDE }}>
        <T k={`${k}h`} s={{ size: 15, color: s.hint }}>{hint}</T>
      </div>
      {bad && <T k="err" s={{ size: 13, color: s.error }}>手机号少了一位</T>}
    </Stack>
  )
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 14, padding: 28 }}>
      <Stack gaps={[4, 22, 16, 22, 14]}>
        <T s={{ size: 22, weight: 600, color: "#1A1A1A" }}>登录图书馆</T>
        <T k="sub" s={{ size: 14, color: s.sub }}>用办借书证时留的手机号</T>
        {field("p", "手机号", "例如 138 0000 0000", true)}
        {field("c", "验证码", "六位数字")}
        <T k="btn" s={{ size: s.btnSize, weight: 500, color: s.btnInk, bg: s.btnBg, pad: [10, 0], radius: 8 }} style={{ textAlign: "center", transition: GLIDE }}>登录</T>
        <T k="link" s={{ size: 14, color: s.link }}>收不到验证码</T>
      </Stack>
    </div>
  )
}

export const loginMoves = {
  hint: (s: Login) => Object.assign(s, { hint: "#6B7280" }),
  text: (s: Login) => Object.assign(s, { sub: "#5F6672", label: "#2B2F36" }),
  error: (s: Login) => Object.assign(s, { error: RED }),
  button: (s: Login) => Object.assign(s, { btnBg: "#1666C5", link: "#1666C5" }),
  border: (s: Login) => Object.assign(s, { border: "#8A919C" }),
}

/** A word on a ground, big enough to judge. */
export function Swatch({ fg, bg, size, weight }: { fg: string; bg: string; size: number; weight: number }) {
  return (
    <div style={{ background: bg, borderRadius: 12, padding: "26px 28px", border: `1px solid ${LINE}` }}>
      <div style={{ color: fg, fontSize: size, fontWeight: weight, lineHeight: 1.5 }}>还书日期是下周二，可以续借一次。</div>
    </div>
  )
}
