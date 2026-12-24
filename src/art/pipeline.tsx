import { Bar, Dot, INK, Line, Mark, Paper, Press, Rows, Word, catVar, range, type ChapterArt } from "jim-learn/kit/art"
import { trace } from "@/lab/colors"

export default {
  "design-to-code": (
    <>
      <rect x={26} y={60} width={96} height={60} fill="none" stroke={trace.type} strokeWidth={1.5} />
      <Bar x={38} y={74} w={72} h={32} r={7} tone="ink" />
      <rect x={56} y={87} width={36} height={6} rx={3} className="fill-background" />
      {[
        [26, 60],
        [122, 60],
        [26, 120],
        [122, 120],
      ].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x - 4} y={y - 4} width={8} height={8} className="fill-background" stroke={trace.type} strokeWidth={1.5} />
      ))}
      <Line d="M130 90H190m-54 -5l-6 5l6 5M184 85l6 5l-6 5" width={1.75} />
      <Paper x={200} y={44} w={96} h={92}>
        <Bar x={212} y={57} w={34} color={trace.type} tone="ink" />
        <Bar x={222} y={71} w={26} tone="mid" />
        <Bar x={253} y={71} w={30} color={trace.type} tone="mid" />
        <Bar x={222} y={85} w={36} tone="mid" />
        <Bar x={263} y={85} w={20} color={trace.type} tone="mid" />
        <Bar x={222} y={99} w={22} tone="mid" />
        <Bar x={249} y={99} w={28} color={trace.type} tone="mid" />
        <Bar x={212} y={113} w={22} color={trace.type} tone="ink" />
      </Paper>
    </>
  ),

  "automated-checks": (
    <Paper x={62} y={18} w={196} h={144}>
      {range(4).map((i) => {
        const ok = i !== 2
        return (
          <g key={i}>
            {!ok && <rect x={70} y={31 + i * 30} width={180} height={28} rx={6} fill={trace.bad} fillOpacity={0.1} />}
            <Mark x={86} y={45 + i * 30} ok={ok} r={8} />
            <Bar x={104} y={42 + i * 30} w={[104, 82, 116, 94][i]} tone={ok ? "soft" : "ink"} color={ok ? undefined : trace.bad} />
          </g>
        )
      })}
    </Paper>
  ),

  upgrading: (
    <>
      <Line d="M160 54V84M52 116V84H268V116M124 84V116M196 84V116" tone="soft" width={1.5} />
      <Bar x={124} y={22} w={72} h={34} r={9} tone="ink" />
      <Word x={160} y={39} size={18} weight={600} middle className="fill-background">
        2.0
      </Word>
      {range(4).map((i) => (
        <Paper key={i} x={26 + i * 72} y={116} w={52} h={40} r={7}>
          <Bar x={36 + i * 72} y={128} w={32} tone="mid" />
          <Bar x={36 + i * 72} y={139} w={22} h={5} />
        </Paper>
      ))}
      <Mark x={78} y={116} ok r={7.5} />
      <Mark x={150} y={116} ok r={7.5} />
      <Mark x={294} y={116} ok r={7.5} />
      <Mark x={222} y={116} r={7.5} />
    </>
  ),

  "review-ai-ui": (
    <Paper x={44} y={16} w={232} h={148}>
      <path d="M44 84V24a8 8 0 0 1 8 -8H268a8 8 0 0 1 8 8V84Z" fill={catVar("purple")} fillOpacity={0.2} />
      <Bar x={102} y={32} w={116} h={10} tone="ink" color={catVar("purple")} />
      <Bar x={118} y={49} w={84} h={5} color={catVar("purple")} tone="mid" />
      <Press x={116} y={62} w={40} h={14} r={7} color={catVar("purple")} />
      <Press x={164} y={62} w={40} h={14} r={7} color={catVar("purple")} />
      {range(3).map((i) => (
        <g key={i}>
          <rect x={58 + i * 70} y={96} width={62} height={54} rx={8} fill="none" stroke={INK} strokeOpacity={0.2} strokeWidth={1.25} />
          <Dot x={72 + i * 70} y={110} r={6} color={catVar("purple")} tone="mid" />
          <Rows x={66 + i * 70} y={124} w={[46, 34]} gap={9} />
        </g>
      ))}
      {(
        [
          [224, 32],
          [212, 68],
          [120, 98],
        ] as const
      ).map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={10} fill={trace.bad} className="stroke-background" strokeWidth={2} />
          <Word x={x} y={y} size={11.5} weight={700} middle className="fill-background">
            {i + 1}
          </Word>
        </g>
      ))}
    </Paper>
  ),
} satisfies ChapterArt
