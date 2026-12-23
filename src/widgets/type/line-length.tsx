import * as React from "react"
import { Artboard, Button, Lab, LabNote, LabReadouts, LabStage, Readout, Redesign, Tuner, defineRedesign, trace } from "@/lab"
import { EssayPage, HUNT, cut, essayBad, huntInk, perLine, type Essay } from "@/samples/essay"

const def = defineRedesign<Essay>({
  title: "一篇短文，从难读到好读",
  width: 640,
  base: essayBad,
  baseNote: "字从左边一直排到右边，一行四十多个字，行和行贴得很紧。读完一行往回找，常常找到同一行，或者跳了一行。",
  steps: [
    { title: "字放大", note: "字号从 13 到 16。同样宽的一行，装的字少了，人也不用凑近看。", focus: ["p0"], change: (s) => void (s.size = 16) },
    { title: "拉开行", note: "行高从 1.25 到 1.8。两行之间有了一条白路，眼睛顺着它走回来。", focus: ["p0", "p1"], change: (s) => void (s.lh = 1.8) },
    { title: "收窄", note: "正文最宽 480，一行 30 个字。右边空着，空着就对了。", focus: ["p0", "p1", "p2"], change: (s) => void (s.width = 480) },
    { title: "四周留白", note: "内边距从 12 到 36。字不再贴着边，读的地方看着像一张纸。", change: (s) => void (s.pad = 36) },
  ],
  render: (s) => <EssayPage s={s} />,
})

export const LineRedesign = () => <Redesign def={def} show={[]} extra={{ label: "一行多少字 / 行高", read: (s) => `${perLine(s)} 个 / ${s.lh}` }} />

export function LineLab() {
  return (
    <Tuner
      title="一行多少字"
      hint="中文每个字一样宽，一行的字数 = 行宽 ÷ 字号，算得准。"
      width={680}
      minHeight={420}
      start={{ width: 640, size: 15, lh: 1.4 }}
      controls={[
        { kind: "slider", key: "width", label: "行宽", min: 140, max: 640, step: 10 },
        { kind: "slider", key: "size", label: "字号", min: 12, max: 22 },
        { kind: "slider", key: "lh", label: "行高", min: 1, max: 2.4, step: 0.05, format: (v) => v.toFixed(2) },
      ]}
      columns={3}
      extra={(v) => <Readout label="一行" value={`${Math.floor(v.width / v.size)} 个字`} />}
      render={(v) => <EssayPage s={{ ...v, pad: 20, justify: false }} frame={680} />}
      remark={(v) => {
        const n = Math.floor(v.width / v.size)
        if (v.size < 13) return { tone: "warn", text: "先别管行长，字太小了。" }
        if (n < 14) return { tone: "warn", text: "一行没几个字，一句话断成三四截，眼睛忙着来回跑。图注可以，长文不行。" }
        if (v.lh < 1.4) return { tone: "bad", text: "行和行贴住了，读着读着会滑到隔壁那一行。" }
        // longer lines need more room between them: about 1.6 at 25 characters, 1.75 at 38
        if (v.lh < 1.27 + n * 0.0125) return { tone: "bad", text: `一行 ${n} 个字，行高 ${v.lh.toFixed(2)} 不够。行越长，回来的路越远，行高得跟着加大。` }
        if (n > 42) return { tone: "warn", text: "行高救回来一些，但还是长。能收窄就收窄。" }
        if (v.lh > 2.1) return { tone: "warn", text: "行和行太远，段落散成了一条条。" }
        return { tone: "good", text: "舒服。眼睛走到头，一收就找到下一行。" }
      }}
    />
  )
}

/* ---------- find the next line ---------- */

const ROUNDS: (keyof typeof HUNT)[] = ["long", "short", "short", "long", "long", "short", "short", "long"]
const LINES = 11

/** The line whose end is marked, round by round; its next line is the one to click. */
const markAt = (game: number, round: number) => 2 + ((game * 5 + round * 7) % (LINES - 4))

export function NextLine() {
  const [game, setGame] = React.useState(0)
  const [log, setLog] = React.useState<{ kind: keyof typeof HUNT; ms: number; slips: number }[]>([])
  const [on, setOn] = React.useState(false)
  const [slips, setSlips] = React.useState(0)
  const from = React.useRef(0)
  const round = log.length
  const done = round >= ROUNDS.length
  const kind = ROUNDS[Math.min(round, ROUNDS.length - 1)]
  const { n, lh } = HUNT[kind]
  const mark = markAt(game, round)

  const pick = (i: number) => {
    if (i !== mark + 1) return setSlips(slips + 1)
    setLog([...log, { kind, ms: performance.now() - from.current, slips }])
    setSlips(0)
    from.current = performance.now()
  }
  const sum = (k: keyof typeof HUNT) => {
    const mine = log.filter((l) => l.kind === k)
    return { ms: mine.reduce((a, l) => a + l.ms, 0) / (mine.length || 1), slips: mine.reduce((a, l) => a + l.slips, 0) }
  }
  const [long, short] = [sum("long"), sum("short")]
  return (
    <Lab
      title="找下一行"
      hint="粉点标着某一行的末尾。点它下一行开头的两个字，越快越好，一共八轮。电脑上做更准。"
      onReset={() => {
        setGame(game + 1)
        setLog([])
        setOn(false)
        setSlips(0)
      }}
    >
      <LabStage>
        <Artboard width={740} minHeight={300} label="一段文字">
          {on && !done ? (
            <div style={{ color: huntInk.ink, fontSize: 14, lineHeight: lh, background: huntInk.paper, width: "100%", padding: "12px 16px", borderRadius: 12 }}>
              {cut(n, LINES).map((line, i) => (
                <div key={i} style={{ whiteSpace: "nowrap" }}>
                  <button type="button" onClick={() => pick(i)} aria-label={`第 ${i + 1} 行开头`} style={{ font: "inherit", color: "inherit", padding: 0, cursor: "pointer" }}>
                    {line.slice(0, 2)}
                  </button>
                  {line.slice(2)}
                  {i === mark && <span aria-label="这一行的末尾" className="ml-1 inline-block size-2 rounded-full" style={{ background: trace.edge }} />}
                </div>
              ))}
            </div>
          ) : (
            <div className="grid min-h-72 place-items-center">
              {done ? (
                <p className="text-body text-muted-foreground">八轮结束，成绩在下面。</p>
              ) : (
                <Button
                  variant="primary"
                  onClick={() => {
                    setOn(true)
                    from.current = performance.now()
                  }}
                >
                  开始
                </Button>
              )}
            </div>
          )}
        </Artboard>
      </LabStage>
      <LabReadouts>
        <Readout label="第几轮" value={`${Math.min(round + (on && !done ? 1 : 0), ROUNDS.length)} / ${ROUNDS.length}`} />
        <Readout label={`一行 ${HUNT.long.n} 字，挤`} value={done ? `${(long.ms / 1000).toFixed(1)} 秒` : "——"} sub={done ? `点错 ${long.slips} 次` : undefined} />
        <Readout label={`一行 ${HUNT.short.n} 字，松`} value={done ? `${(short.ms / 1000).toFixed(1)} 秒` : "——"} sub={done ? `点错 ${short.slips} 次` : undefined} />
      </LabReadouts>
      <LabNote>
        {done
          ? long.ms > short.ms * 1.1
            ? `长而挤的那种，你平均多花了 ${((long.ms - short.ms) / 1000).toFixed(1)} 秒找下一行。读一篇文章要找几十次。`
            : "这次两种差不多。样本只有八轮，运气成分很大，换一组再试，或者留意哪一种更费神。"
          : "有两种排法混着出现：一种又长又挤，一种短而松。"}
      </LabNote>
    </Lab>
  )
}
