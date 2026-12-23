import { Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, meta, title } from "./look"

/** A few paragraphs, and everything about how they are set. */
export type Essay = { width: number; size: number; lh: number; pad: number; justify: boolean }

export const essayBad: Essay = { width: 640, size: 13, lh: 1.25, pad: 12, justify: false }

const P = [
  "巷口修钟表的人姓邵，店面只有一张桌子宽。他说钟表坏了，十有八九不是坏在大处，是一粒灰，或者一滴干了的油。找到它要一上午，拿掉它只要一秒。",
  "来的人常常问，为什么不换个新的。他就把表盖合上，放到对方耳朵边，让他听。走得好的表，声音是匀的，像一个人睡着了。",
  "去年冬天他关了店，把工具分给三个徒弟。最小的那个只拿到一把镊子，后来她告诉我，那是他用得最久的一把。",
]

export function EssayPage({ s, frame = 640 }: { s: Essay; frame?: number }) {
  return (
    <div data-fill="" style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: s.pad, width: frame }}>
      <div style={{ maxWidth: s.width }}>
        <T k="title" s={title(24)}>一粒灰</T>
        <T k="meta" s={meta(13)} style={{ margin: "4px 0 16px" }}>短文，读完要 1 分钟</T>
        <Stack gaps={Math.round(s.size * 0.9)}>
          {P.map((p, i) => <T key={i} k={`p${i}`} s={{ size: s.size, color: INK, lh: s.lh }} style={{ textAlign: s.justify ? "justify" : "left" }}>{p}</T>)}
        </Stack>
      </div>
    </div>
  )
}

/** A Chinese character is exactly one em wide, so a line holds this many. */
export const perLine = (s: Essay, frame = 640) => Math.floor(Math.min(s.width, frame - s.pad * 2 - 2) / s.size)

const LONG =
  "天刚亮的时候山路上全是雾走在前面的人只剩一个影子声音倒是听得很清楚他说左边是沟右边是茶田踩着石头走就不会错我数着脚下的石头一块一块往上走到第一百块的时候雾忽然散了整个山谷露出来茶田一层一层像刚梳过的头发有人在很远的地方唱歌听不清词只听得见调子他停下来说那是采茶的人在换山头唱给对面的人听的对面果然有人接了一句然后整座山就醒了我们坐在路边吃了两个冷馒头喝完一壶水太阳已经晒到了背上下山的时候他走得很慢说上山看路下山看景这句话我记了很多年后来走过的山路不少却再也没有遇到过那样的一场雾也没有再听见有人隔着山谷唱歌"

/** The same text cut into lines of `n` characters, for hunting the start of the next line. */
export const cut = (n: number, lines: number) => Array.from({ length: lines }, (_, i) => LONG.slice((i * n) % (LONG.length - n), ((i * n) % (LONG.length - n)) + n))

export const HUNT = { long: { n: 48, lh: 1.25 }, short: { n: 26, lh: 1.8 } }
export const huntInk = { ink: INK, grey: GREY }
