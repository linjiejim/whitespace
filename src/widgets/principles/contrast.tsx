import * as React from "react"
import { Button, Lab, LabNote, LabReadouts, LabStage, Readout, Redesign, Tuner, defineRedesign } from "@/lab"
import { StoryCard, greyAt, storyBad, storyMoves, type Story } from "@/samples/story"

const def = defineRedesign<Story>({
  title: "一张文章卡，拉开差距",
  width: 420,
  base: storyBad,
  baseNote: "字号 14、15、16，粗细 500、600，颜色都是深灰。处处有一点不同，处处看不出不同。",
  steps: [
    { title: "大小", note: "标题从 16 放到 26，辅助信息退到 13。差两倍，不用想就知道先看谁。", focus: ["title"], change: storyMoves.size },
    { title: "粗细", note: "除了标题和「接着读」，其余都回到常规粗细。处处加粗，等于没有加粗。", change: storyMoves.weight },
    { title: "深浅", note: "要读的用近黑，陪衬的用灰。分类、作者、收藏数往后退一步。", focus: ["kind", "meta", "count"], change: storyMoves.tone },
    { title: "实心", note: "整张卡只有一处实心色块，就是想让人点的那个。", focus: ["more"], change: storyMoves.action },
  ],
  render: (s) => <StoryCard s={s} />,
})

export const ContrastRedesign = () => <Redesign def={def} show={["sizes", "contrast", "colors"]} />

export function ContrastLab() {
  return (
    <Tuner
      title="拉到多开才够"
      hint="正文固定 15 px。只动标题和辅助信息，看什么时候一眼分得出三层。"
      width={420}
      minHeight={360}
      start={{ size: 17, grey: 26, bold: true }}
      controls={[
        { kind: "slider", key: "size", label: "标题字号", min: 13, max: 48 },
        { kind: "slider", key: "grey", label: "辅助信息有多浅", min: 10, max: 80, format: (v) => `亮度 ${v}%` },
        { kind: "switch", key: "bold", label: "标题加粗" },
      ]}
      columns={2}
      show={["contrast"]}
      extra={(v) => <Readout label="标题是正文的" value={`${(v.size / 15).toFixed(2)} 倍`} />}
      render={(v) => {
        const s = structuredClone(storyBad)
        storyMoves.size(s)
        storyMoves.weight(s)
        storyMoves.tone(s)
        Object.assign(s.title, { size: v.size, weight: v.bold ? 600 : 400 })
        for (const k of ["kind", "meta", "count"] as const) s[k].color = greyAt(v.grey)
        return <StoryCard s={s} />
      }}
      remark={(v, reading) => {
        const times = v.size / 15
        if (reading && reading.contrast < 4.5) return { tone: "bad", text: "辅助信息浅过头了：对比度不到 4.5，光线一亮就看不见。退后，不是消失。" }
        if (times < 1.05) return { tone: "bad", text: "标题不比正文大，谁是标题全靠猜。" }
        if (times < 1.35) return { tone: "warn", text: v.bold ? "标题和正文差得太少，主要靠加粗在撑。" : "标题和正文差得太少，看着像同一种字没对准。" }
        if (times > 2.6) return { tone: "warn", text: "标题独占了整张卡，后面的内容像脚注。放在海报上可以，放在列表里就太吵。" }
        if (v.grey < 30) return { tone: "warn", text: "标题跳出来了，但作者和日期跟正文一样深，还是在抢。" }
        return { tone: "good", text: "三层分明：先看标题，再看正文，想知道是谁写的再找那行小字。" }
      }}
    />
  )
}

/* ---------- can you tell which is larger? ---------- */

const DIFFS = [1, 2, 4, 1, 6, 2, 4, 6]
const LINES = ["老火车站改成了书店", "站台还留着原来的钟"]

/** Which line got the larger type, round by round: a fixed shuffle per game, so a replay isn't the same quiz. */
const upperIsLarger = (game: number, round: number) => ((game * 7 + round * 5 + ((game + round) >> 1)) % 3) % 2 === 0

export function SizeDuel() {
  const [game, setGame] = React.useState(0)
  const [round, setRound] = React.useState(0)
  const [shown, setShown] = React.useState(false)
  const [seen, setSeen] = React.useState(false)
  const [right, setRight] = React.useState<boolean[]>([])
  const done = round >= DIFFS.length
  const diff = DIFFS[Math.min(round, DIFFS.length - 1)]
  const upper = upperIsLarger(game, round)

  React.useEffect(() => {
    if (!shown) return
    const t = setTimeout(() => {
      setShown(false)
      setSeen(true)
    }, 700)
    return () => clearTimeout(t)
  }, [shown])

  const answer = (saidUpper: boolean) => {
    setRight((old) => [...old, saidUpper === upper])
    setRound(round + 1)
    setSeen(false)
  }
  const score = (d: number) => {
    const at = DIFFS.map((x, i) => [x, i] as const).filter(([x]) => x === d)
    return `${at.filter(([, i]) => right[i]).length} / ${at.length}`
  }
  return (
    <Lab
      title="哪一行字更大"
      hint="两行字只闪现 0.7 秒，说出哪一行大。一共八轮，差 1、2、4、6 px 的各两轮。"
      onReset={() => {
        setGame(game + 1)
        setRound(0)
        setRight([])
        setShown(false)
        setSeen(false)
      }}
    >
      <LabStage>
        <div className="mx-auto flex h-28 max-w-sm flex-col items-center justify-center gap-4 text-center">
          {done ? (
            <p className="text-body text-muted-foreground">八轮结束，下面是你的成绩。</p>
          ) : shown ? (
            LINES.map((line, i) => (
              <p key={line} className="leading-tight" style={{ fontSize: 16 + (upper === (i === 0) ? diff : 0) }}>
                {line}
              </p>
            ))
          ) : (
            <p className="text-body text-muted-foreground">{seen ? "上面那行大，还是下面那行大？" : `第 ${round + 1} 轮`}</p>
          )}
        </div>
      </LabStage>
      <div className="flex min-h-14 flex-wrap items-center justify-center gap-2 px-4 py-3">
        {done ? null : seen ? (
          <>
            <Button variant="secondary" onClick={() => answer(true)}>上面</Button>
            <Button variant="secondary" onClick={() => answer(false)}>下面</Button>
            <Button variant="ghost" onClick={() => setShown(true)}>再看一眼</Button>
          </>
        ) : (
          <Button variant="primary" disabled={shown} onClick={() => setShown(true)}>
            看一眼
          </Button>
        )}
      </div>
      <LabReadouts>
        {[1, 2, 4, 6].map((d) => (
          <Readout key={d} label={`差 ${d} px`} value={done ? score(d) : "——"} />
        ))}
      </LabReadouts>
      <LabNote>
        {done
          ? "每种只有两轮，蒙也能蒙对一半，别太当真。留意的是感觉：差 6 px 不用想，差 1 px 要犹豫。看界面的人不会停下来替你犹豫。"
          : "底下的成绩等八轮做完再揭晓。"}
      </LabNote>
    </Lab>
  )
}
