import { Readout, Tuner, contrastOf, floor1 } from "@/lab"
import { LightnessRows, ThemedApp, makeTheme, whiteOn } from "@/samples/themed"

export function ThemeFromThree() {
  return (
    <Tuner
      title="三个输入，算出一整套"
      hint="底色、强调色、对比度各管一件事，其余颜色都由公式算出来。"
      width={560}
      minHeight={300}
      start={{ hue: 260, tint: 20, accent: 270, contrast: 45, dark: false }}
      controls={[
        { kind: "slider", key: "hue", label: "底色偏向", min: 0, max: 360, step: 5, format: (v) => `${v}°` },
        { kind: "slider", key: "tint", label: "底色有多浓", min: 0, max: 100, step: 5, format: (v) => `${v}%` },
        { kind: "slider", key: "accent", label: "强调色", min: 0, max: 360, step: 5, format: (v) => `${v}°` },
        { kind: "slider", key: "contrast", label: "对比度", min: 0, max: 100, step: 5, format: String },
        { kind: "switch", key: "dark", label: "深色" },
      ]}
      columns={2}
      show={["contrast"]}
      extra={(v) => <Readout label="算出来的颜色" value={`${Object.keys(makeTheme(v)).length} 个`} />}
      render={(v) => <ThemedApp t={makeTheme(v)} />}
      remark={(v, reading) => {
        const t = makeTheme(v)
        if (reading && reading.contrast < 4.5) return { tone: "warn", text: `「${reading.weakest}」只有 ${floor1(reading.contrast)}。把对比度往上推，所有的字一起变清楚，不用一个个改。` }
        if (v.tint > 60) return { tone: "neutral", text: "底色浓到看得出颜色了。做品牌感可以，整天盯着看会累，照片和图表的颜色也会被带偏。" }
        if (v.contrast > 85) return { tone: "good", text: `对比度拉到这么高，就是一套给视力弱的人用的主题，没有另外设计。最淡的字和底也有 ${floor1(contrastOf(t.faint, t.panel))}。` }
        return { tone: "good", text: "随便转底色和强调色，它都不会难看，因为深浅的台阶是公式定的，和色相无关。" }
      }}
    />
  )
}

export function SameLightness() {
  return (
    <Tuner
      title="都说自己一样亮"
      hint="两排各七个颜色，每排都用同一个亮度数字。看白字在哪一排忽清楚忽模糊。"
      width={460}
      start={{ l: 58 }}
      controls={[{ kind: "slider", key: "l", label: "亮度", min: 30, max: 85, format: (v) => `${v}%` }]}
      columns={1}
      extra={(v) => {
        const r = whiteOn(v.l)
        return (
          <>
            <Readout label="HSL 白字对比度" value={`${floor1(r.hsl[0])} 到 ${floor1(r.hsl[1])}`} />
            <Readout label="OKLCH 白字对比度" value={`${floor1(r.oklch[0])} 到 ${floor1(r.oklch[1])}`} />
          </>
        )
      }}
      render={(v) => <LightnessRows l={v.l} />}
      remark={(v) => {
        const r = whiteOn(v.l)
        const [a, b] = [r.hsl[1] / r.hsl[0], r.oklch[1] / r.oklch[0]]
        return { tone: "neutral", text: `HSL 那排最高是最低的 ${a.toFixed(1)} 倍，OKLCH 那排是 ${b.toFixed(1)} 倍。差得越小，公式越敢用：换个色相，深浅不会跟着跑。` }
      }}
    />
  )
}
