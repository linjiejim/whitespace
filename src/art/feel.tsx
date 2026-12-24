import { Bar, Dot, INK, Line, Paper, Word, range, type ChapterArt } from "jim-learn/kit/art"
import { trace } from "@/lab/colors"

export default {
  targets: (
    <>
      <Line d="M96 128C124 116 134 104 158 98" dash />
      <circle cx={206} cy={88} r={50} fill={trace.gap} fillOpacity={0.14} stroke={trace.gap} strokeWidth={1.5} strokeDasharray="4 4" />
      <Dot x={206} y={88} r={22} tone="ink" />
      <path d="M200 78.5v19l15 -9.5z" className="fill-background" />
      <path d="M74 112l23 9.5l-9.8 3.7l-3.8 9.8z" fill={INK} fillOpacity={0.88} stroke={INK} strokeOpacity={0.88} strokeWidth={2} strokeLinejoin="round" />
    </>
  ),

  "response-time": (
    <>
      {/* drawn to scale: a tenth of a second, a second, ten */}
      {(
        [
          ["0.1 秒", 2],
          ["1 秒", 20],
          ["10 秒", 200],
        ] as const
      ).map(([name, w], i) => (
        <g key={name}>
          <Word x={78} y={50 + i * 40} size={13} middle={false} end tone="mid">
            {name}
          </Word>
          <Bar x={90} y={36 + i * 40} w={200} h={18} r={3} tone="faint" />
          <Bar x={90} y={36 + i * 40} w={w} h={18} r={Math.min(3, w / 2)} color={trace.time} tone="ink" />
        </g>
      ))}
    </>
  ),

  "five-states": (
    <>
      {range(5).map((i) => (
        <Paper key={i} x={18 + i * 58} y={42} w={52} h={96} />
      ))}
      <rect x={32} y={70} width={24} height={24} rx={5} fill="none" stroke={INK} strokeOpacity={0.4} strokeWidth={1.5} strokeDasharray="3 3" />
      <Bar x={30} y={104} w={28} h={5} />
      <circle cx={102} cy={82} r={11} fill="none" stroke={INK} strokeOpacity={0.14} strokeWidth={3} />
      <path d="M102 71a11 11 0 0 1 11 11" fill="none" stroke={trace.time} strokeWidth={3} strokeLinecap="round" />
      <Bar x={88} y={104} w={28} h={5} tone="faint" />
      <Dot x={160} y={82} r={11} color={trace.bad} tone="ink" />
      <path d="M160 76v7m0 4.4v.2" fill="none" className="stroke-background" strokeWidth={2.4} strokeLinecap="round" />
      <Bar x={146} y={104} w={28} h={5} />
      <Bar x={200} y={52} w={36} h={12} r={3} tone="mid" />
      {range(6).map((i) => (
        <Bar key={i} x={258} y={50 + i * 14} w={36} h={10} r={3} tone="mid" />
      ))}
    </>
  ),
} satisfies ChapterArt
