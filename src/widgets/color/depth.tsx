import { Redesign, Tuner, defineRedesign } from "@/lab"
import { LayersApp, layerMoves, layersFrom, layersInverted, lights, type Layers } from "@/samples/layers"

const def = defineRedesign<Layers>({
  title: "把颜色反过来，不等于深色模式",
  width: 460,
  base: layersInverted,
  baseNote: "白变黑、黑变白，就交差了。结果卡片和页面糊成一片，菜单浮在哪也看不出，深蓝按钮闷在黑底里。",
  steps: [
    { title: "底不用纯黑", note: "页面从纯黑提到深灰。留出往下、往上走的余地，白字也不那么晃。", change: layerMoves.page },
    { title: "越近越亮", note: "深色里影子看不见，改用亮度分层：卡片比页面亮一点，菜单再亮一点，像有光从前面照过来。", change: layerMoves.raise },
    { title: "字收一点", note: "纯白字压到九成亮，次要的字提到中灰。长时间看不刺眼，主次也还在。", change: layerMoves.text },
    { title: "强调色换浅", note: "深蓝在深底上沉下去了，换成浅蓝，按钮上的字改用深色。", change: layerMoves.accent },
    { title: "补一条线", note: "菜单和卡片叠在一起的地方，加一圈浅灰的边，边界就清楚了。", change: layerMoves.line },
  ],
  render: (s) => <LayersApp s={s} />,
})

export const DarkRedesign = () => <Redesign def={def} show={["contrast"]} extra={{ label: "页面 / 卡片 / 菜单多亮", read: lights }} />

export function DepthLab() {
  return (
    <Tuner
      title="线、底色、阴影"
      hint="三种分层的办法，先一个个单独开，再切到深色看谁还管用。"
      width={460}
      start={{ line: false, tone: false, shadow: true, strength: 50, dark: false }}
      controls={[
        { kind: "switch", key: "line", label: "描一条线" },
        { kind: "switch", key: "tone", label: "底色有深浅" },
        { kind: "switch", key: "shadow", label: "阴影" },
        { kind: "switch", key: "dark", label: "深色模式" },
        { kind: "slider", key: "strength", label: "有多明显", min: 10, max: 100, step: 5, format: (v) => `${v}%` },
      ]}
      columns={2}
      render={(v) => <LayersApp s={layersFrom(v)} />}
      remark={(v) => {
        const n = [v.line, v.tone, v.shadow].filter(Boolean).length
        if (!n) return { tone: "bad", text: "三样都没开，菜单里的字和底下的卡片搅在一起了。" }
        if (v.dark && v.shadow && !v.tone && !v.line) return { tone: "bad", text: "深底上几乎看不见影子。只靠阴影的界面，一到深色就塌成一片。" }
        if (n === 3) return { tone: "warn", text: v.strength > 60 ? "三样全开还很重，每张卡片都像镶了框。" : "三样都用上了。能分清，但有点啰嗦，减掉一样试试。" }
        if (v.strength > 80) return { tone: "warn", text: "分是分清了，边界比内容还抢眼。" }
        if (v.strength < 25) return { tone: "warn", text: "淡到看不太出来，换一块普通屏幕就没了。" }
        if (v.line && !v.tone && !v.shadow) return { tone: "good", text: "只用线：干净，亮暗都管用。菜单浮在卡片上时，两层线会叠到一起，稍微有点乱。" }
        if (v.tone && !v.shadow && !v.line) return { tone: v.dark ? "good" : "neutral", text: v.dark ? "深色里最管用的一招：越靠前越亮。" : "页面灰、卡片白，很好分。可是菜单和卡片都是白的，浮起来的那层分不出来。" }
        if (v.shadow && n === 1) return { tone: "neutral", text: "只用阴影：每张卡片都浮着，菜单只好靠更大的影子显得更高。浅色里够用，切到深色再看。" }
        return { tone: "good", text: v.shadow ? "平铺的靠线或底色，浮起来的靠阴影，各管一层。" : "线和底色搭着用，亮暗都稳。" }
      }}
    />
  )
}
