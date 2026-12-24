import { Bar, Gap, INK, Line, Paper, Rows, Word, type ChapterArt } from "jim-learn/kit/art"
import { trace } from "@/lab/colors"

export default {
  "type-scale": (
    <>
      {(
        [
          [32, 62],
          [20, 98],
          [16, 128],
          [13, 154],
        ] as const
      ).map(([px, y], i) => (
        <g key={px}>
          <Word x={82} y={y} size={14} weight={600} color={trace.type} end>
            {px}
          </Word>
          <Word x={102} y={y} size={px * 1.25} weight={i < 2 ? 700 : 400} tone={i === 3 ? "mid" : "ink"}>
            字号阶梯
          </Word>
        </g>
      ))}
    </>
  ),

  "line-length": (
    <Paper x={40} y={18} w={240} h={144}>
      <Line d="M66 42H254M66 37V47M254 37V47" color={trace.type} width={1.5} />
      <Rows x={66} y={62} w={[188, 188, 188, 120]} gap={24} h={7} tone="mid" />
      <Line d="M258 90C268 98 262 101.5 246 101.5H80C64 101.5 58 105 57 111m-4.5 -4l4.5 5l4.5 -5" color={trace.type} width={1.5} dash={false} />
    </Paper>
  ),

  paragraphs: (
    <Paper x={70} y={12} w={180} h={156}>
      <Rows x={92} y={26} w={[136, 128, 70]} />
      <Gap x={92} y={53} w={136} h={32} color={trace.gap} />
      <Bar x={92} y={85} w={72} h={10} tone="ink" />
      <Gap x={92} y={95} w={136} h={8} color={trace.gap} />
      <Rows x={92} y={103} w={[136, 130, 136, 124, 88]} />
    </Paper>
  ),

  "cjk-punctuation": (
    <>
      {["标点不站行首，", "也有它的规矩。"].map((line, r) => (
        <g key={line}>
          {[...line].map((c, i) => {
            const mark = i === 6
            return (
              <g key={i}>
                <rect x={41 + i * 34} y={50 + r * 44} width={34} height={34} fill={mark ? trace.type : "none"} fillOpacity={0.16} stroke={mark ? trace.type : INK} strokeOpacity={mark ? 1 : 0.2} />
                {mark ? (
                  <Word x={41 + i * 34 + 4} y={50 + r * 44 + 26} size={26} weight={700} color={trace.type}>
                    {c}
                  </Word>
                ) : (
                  <Word x={58 + i * 34} y={67 + r * 44} size={21} middle>
                    {c}
                  </Word>
                )}
              </g>
            )
          })}
        </g>
      ))}
    </>
  ),

  "mixed-script": (
    <>
      <Word x={138} y={107} size={48} end>
        文字
      </Word>
      <Gap x={140} y={56} w={11} h={64} color={trace.type} />
      <Word x={153} y={107} size={48}>
        Aa
      </Word>
      <Gap x={217} y={56} w={11} h={64} color={trace.type} />
      <Word x={230} y={107} size={48}>
        混
      </Word>
    </>
  ),

  // the lower row is the upper one with its colour taken out, not greys picked to look right,
} satisfies ChapterArt
