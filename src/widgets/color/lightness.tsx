import { Readout, Redesign, Tuner, defineRedesign, floor1, oklch } from "@/lab"
import { INK, PAPER } from "@/samples/look"
import { AgendaDay, agendaBad, agendaMoves, standsOut, type Agenda } from "@/samples/agenda"

const def = defineRedesign<Agenda>({
  title: "一天的安排，先去色再上色",
  width: 380,
  base: agendaBad,
  baseNote: "五件事五种颜色，都很鲜。说明里写着体检最要紧，可是从画面上看不出来。",
  steps: [
    { title: "去掉颜色", note: "变成黑白就露馅了：五块几乎一样深。颜色不同，轻重却相同。", change: agendaMoves.grey },
    { title: "排明暗", note: "先只用黑白灰。最要紧的那块压深，其余都放浅。主次已经有了。", focus: ["b1"], change: agendaMoves.step },
    { title: "给主角上色", note: "明暗不动，只给体检换上砖红。颜色是往明暗上添，不是代替它。", focus: ["b1"], change: agendaMoves.tint },
    { title: "其余淡淡分两类", note: "跑腿的用一点蓝，见人的用一点绿，都很浅。要分类时看得出，不看时不吵。", focus: ["b0", "b2", "b3", "b4"], change: agendaMoves.rest },
  ],
  render: (s) => <AgendaDay s={s} />,
})

export const LightnessRedesign = () => <Redesign def={def} show={[]} extra={{ label: "体检和别的差多少", read: (s) => `${floor1(standsOut(s))} : 1` }} />

export function LightnessLab() {
  const colors = (v: { main: number; rest: number; hue: number }) => ({ main: oklch(v.main / 100, 0.13, v.hue), rest: oklch(v.rest / 100, 0.05, (v.hue + 150) % 360) })
  const agenda = (v: { main: number; rest: number; hue: number; grey: boolean }): Agenda => {
    const c = colors(v)
    const ink = (bg: string, l: number) => ({ bg, ink: l < 62 ? PAPER : INK })
    return { grey: v.grey, bar: null, blocks: [ink(c.rest, v.rest), ink(c.main, v.main), ink(c.rest, v.rest), ink(c.rest, v.rest), ink(c.rest, v.rest)] }
  }
  return (
    <Tuner
      title="颜色随便转，明暗说了算"
      hint="先转色相，看主次变不变；再动两个明暗。随时打开「去掉颜色」核对。"
      width={380}
      start={{ hue: 40, main: 62, rest: 70, grey: false }}
      controls={[
        { kind: "slider", key: "hue", label: "色相", min: 0, max: 360, step: 5, format: (v) => `${v}°` },
        { kind: "slider", key: "main", label: "体检的亮度", min: 25, max: 95, format: (v) => `${v}%` },
        { kind: "slider", key: "rest", label: "其余的亮度", min: 25, max: 97, format: (v) => `${v}%` },
        { kind: "switch", key: "grey", label: "去掉颜色" },
      ]}
      columns={2}
      extra={(v) => <Readout label="明暗差" value={`${floor1(standsOut(agenda(v)))} : 1`} />}
      render={(v) => <AgendaDay s={agenda(v)} />}
      remark={(v) => {
        const gap = standsOut(agenda(v))
        if (gap < 1.6) return { tone: "bad", text: "去掉颜色就分不出谁要紧了。有的人天生分不清红和绿，他们看到的就接近这样。" }
        if (gap < 3) return { tone: "warn", text: "分得出，但要看一眼才确定。再拉开一点。" }
        return { tone: "good", text: v.main < v.rest ? "不管色相转到哪，体检都最先被看到。" : "反过来也行：别的都深，只有它亮。深色界面就是这么做的。" }
      }}
    />
  )
}
