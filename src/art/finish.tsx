import { Bar, INK, Line, Paper, Word, range, type ChapterArt } from "jim-learn/kit/art"
import { trace } from "@/lab/colors"

/** An ease-out: time runs to the right, how far along it is runs up. */
const eased = (p: number) => ({ x: 52 + 216 * p, y: 136 - 92 * (1 - (1 - p) ** 3) })

export default {
  motion: (
    <>
      <Line d="M40 28V148H288" tone="soft" />
      <path d={range(41).map((i) => `${i ? "L" : "M"}${eased(i / 40).x} ${eased(i / 40).y.toFixed(1)}`).join("")} fill="none" stroke={trace.time} strokeWidth={2} strokeOpacity={0.5} />
      {range(7).map((i) => (
        <circle key={i} cx={eased(i / 6).x} cy={eased(i / 6).y} r={11} fill={trace.time} fillOpacity={0.12 + i * i * 0.0245} />
      ))}
    </>
  ),

  writing: (
    <>
      <rect x={34} y={68} width={88} height={44} rx={9} fill="none" stroke={INK} strokeOpacity={0.3} strokeWidth={1.5} />
      <Word x={78} y={90} size={20} middle tone="mid">
        确定
      </Word>
      <Line d="M50 91H106" tone="ink" width={1.75} />
      <Line d="M136 90h22m-6 -5l6 5l-6 5" width={1.75} />
      <Bar x={172} y={64} w={116} h={52} r={10} tone="ink" />
      <Word x={230} y={90} size={21} middle className="fill-background">
        退 96 元
      </Word>
    </>
  ),

  accessibility: (
    <>
      <rect x={30} y={60} width={76} height={64} rx={10} fill={INK} fillOpacity={0.2} />
      <Paper x={30} y={54} w={76} h={62} r={10}>
        <Word x={68} y={85} size={20} weight={600} middle>
          Tab
        </Word>
      </Paper>
      {range(3).map((i) => (
        <Bar key={i} x={150} y={32 + i * 44} w={118} h={28} r={7} tone={i === 1 ? "ink" : "soft"} />
      ))}
      <rect x={144.5} y={70.5} width={129} height={39} rx={11.5} fill="none" stroke={trace.gap} strokeWidth={3} />
      <Line d="M118 90h14m-5 -4.5l5 4.5l-5 4.5" color={trace.gap} width={1.75} />
    </>
  ),
} satisfies ChapterArt
