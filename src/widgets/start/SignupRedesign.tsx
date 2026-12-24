import { Redesign, defineRedesign } from "@/lab"
import { SignupCard, signupBad, signupSteps, type Signup } from "@/samples/signup"

/** What each step says and points at, in the order of signupSteps. */
const SAID: { note: string; focus?: string[] }[] = [
  { note: "内容一个字没动，只改间距：同一组隔 8，组与组隔 24。" },
  { note: "全部靠到同一条左边线，标签和内容各占一列。" },
  { note: "标题明显大，其余退到 15 和 13，一眼看到主角。", focus: ["title"] },
  { note: "文字只用黑和灰，红色只留给「仅剩 6 个名额」。", focus: ["tag"] },
  { note: "两个按钮用同一套高度和圆角，只靠填充分主次。", focus: ["book", "save"] },
  { note: "正文行高 1.3 改到 1.7，四周留白 18 改到 32。字没变少，读着不挤了。", focus: ["desc"] },
]

const def = defineRedesign<Signup>({
  title: "一张报名卡片，改六步",
  width: 380,
  base: signupBad,
  baseNote: "每样东西都想抢眼，结果都不抢眼。",
  steps: signupSteps.map((step, i) => ({ ...step, ...SAID[i] })),
  render: (s) => <SignupCard s={s} />,
})

export function SignupRedesign() {
  return <Redesign def={def} />
}
