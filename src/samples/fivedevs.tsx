import { seeded } from "@/lab/color-math"
import { GREY, INK, LINE, PAPER } from "./look"
import { T } from "./parts"

/** The same dialog foot, built by five people from the same component. */
export type Freedom = "all" | "some" | "few"

const COLORS = ["#1D4ED8", "#2563EB", "#1A1A1A", "#0F766E", "#3B82F6", "#111827"]
const NAMES = ["小周", "阿宽", "老秦", "何米", "文远"]
const pick = <V,>(rnd: () => number, list: V[]) => list[Math.floor(rnd() * list.length)]

type Look = { bg: string; size: number; h: number; r: number; w: number; pad: number; second: "line" | "plain" | "grey" }

/** What one person ends up with. `all`: every style is a prop. `some`: color and size are. `few`: kind and size only. */
export function lookOf(seed: number, freedom: Freedom): Look {
  const rnd = seeded(seed)
  const free: Look = { bg: pick(rnd, COLORS), size: pick(rnd, [13, 14, 15, 16]), h: pick(rnd, [30, 32, 34, 36, 40]), r: pick(rnd, [4, 6, 8, 18]), w: pick(rnd, [400, 500, 600, 700]), pad: pick(rnd, [12, 14, 16, 20, 24]), second: pick(rnd, ["line", "plain", "grey"]) }
  const big = rnd() > 0.7
  if (freedom === "all") return free
  if (freedom === "some") return { ...free, size: 14, h: big ? 40 : 32, r: 8, w: 500, pad: 14 }
  return { bg: INK, size: 14, h: big ? 40 : 32, r: 8, w: 500, pad: 14, second: "line" }
}

export const looksOf = (round: number, freedom: Freedom) => NAMES.map((_, i) => lookOf(round * 7 + i * 13 + 5, freedom))
export const distinctLooks = (looks: Look[]) => new Set(looks.map((l) => JSON.stringify(l))).size

export function FiveFeet({ looks }: { looks: Look[] }) {
  return (
    <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, padding: "6px 20px" }}>
      {looks.map((l, i) => {
        const base: React.CSSProperties = { height: l.h, padding: `0 ${l.pad}px`, borderRadius: l.r, fontSize: l.size, fontWeight: l.w, display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderTop: i ? `1px solid ${LINE}` : undefined }}>
            <T s={{ size: 13, color: GREY }} style={{ flex: 1 }}>{NAMES[i]}做的</T>
            <div data-t="" style={{ ...base, color: INK, background: l.second === "grey" ? "#ECECEC" : PAPER, border: `1px solid ${l.second === "line" ? "#C9C9C9" : "transparent"}` }}>取消</div>
            <div data-t="" style={{ ...base, color: PAPER, background: l.bg, border: "1px solid transparent" }}>保存</div>
          </div>
        )
      })}
    </div>
  )
}

const code = (text: string): [string, boolean?][] => text.trim().split("\n").map((l) => (l.startsWith("*") ? [l.slice(1), true] : [l]))

export type Api = { code: [string, boolean?][]; ways: string }

/** The same delete button asked for through five versions of a component's interface. */
export const API: Record<"loose" | "kind" | "size" | "state" | "guard", Api> = {
  loose: {
    ways: "数不清",
    code: code(`
<Button
  color="#d92d20"
  textColor="white"
  bold
  rounded={6}
  height={34}
  isDanger
  isOutline={false}
  isLoading={saving}
  loadingText="请稍候"
  onClick={remove}
>
  确定
</Button>`),
  },
  kind: {
    ways: "4 种 × 随便多高",
    code: code(`
<Button
*  variant="destructive"
  height={34}
  isLoading={saving}
  loadingText="请稍候"
  onClick={remove}
>
  确定
</Button>`),
  },
  size: {
    ways: "4 种 × 3 号",
    code: code(`
<Button
  variant="destructive"
*  size="md"
  isLoading={saving}
  loadingText="请稍候"
  onClick={remove}
>
  确定
</Button>`),
  },
  state: {
    ways: "4 种 × 3 号",
    code: code(`
<Button
  variant="destructive"
  size="md"
*  loading={saving}
  onClick={remove}
>
*  删除相册
</Button>`),
  },
  guard: {
    ways: "4 种 × 3 号，图标必须有名字",
    code: code(`
*// 只有图标的按钮，不写 label 编译不过
*<IconButton
*  label="删除相册"
*  onClick={remove}
*>
*  <Trash />
*</IconButton>`),
  },
}

