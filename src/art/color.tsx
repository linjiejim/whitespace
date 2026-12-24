import { Bar, INK, Line, Mark, Paper, Rows, catVar, range, type ChapterArt } from "jim-learn/kit/art"
import { trace } from "@/lab/colors"

const WEIGHT = [0.24, 0.42, 0.6, 0.8, 1]

const HUES = ["amber", "green", "pink", "blue", "purple"] as const

const WEEK = [38, 56, 30, 82, 48, 24, 62]

export default {
  lightness: HUES.map((hue, i) => (
    <g key={hue}>
      <Line d={`M${56 + i * 52} 84V103`} tone="soft" />
      <circle cx={56 + i * 52} cy={62} r={19} fill={catVar(hue)} fillOpacity={WEIGHT[i]} />
      <circle cx={56 + i * 52} cy={125} r={19} fill={`oklch(from ${catVar(hue)} l 0 h)`} fillOpacity={WEIGHT[i]} />
    </g>
  )),

  "contrast-ratio": (
    <>
      {[0.16, 0.72, 1].map((o, i) => (
        <g key={o}>
          <Paper x={28 + i * 92} y={28} w={80} h={84}>
            <text x={68 + i * 92} y={87} fontSize={46} fontWeight={600} textAnchor="middle" fill={INK} fillOpacity={o}>
              字
            </text>
          </Paper>
          <Mark x={68 + i * 92} y={136} ok={i > 0} r={9} />
        </g>
      ))}
      <Line d="M114 20V156" color={trace.contrast} width={1.5} dash />
    </>
  ),

  "one-accent": (
    <Paper x={52} y={18} w={216} h={144}>
      {WEEK.map((h, i) => (
        <g key={i}>
          <Bar x={73 + i * 26} y={128 - h} w={18} h={h} r={3} color={i === 3 ? trace.time : undefined} tone={i === 3 ? "ink" : "soft"} />
          <Bar x={77 + i * 26} y={138} w={10} h={4} color={i === 3 ? trace.time : undefined} tone={i === 3 ? "ink" : "faint"} />
        </g>
      ))}
      <Bar x={73} y={32} w={52} h={7} tone="ink" />
    </Paper>
  ),

  depth: (
    <>
      <path d="M0 0H160V180H0Z" className="fill-popover" />
      <path d="M160 0H320V180H160Z" fill={INK} fillOpacity={0.92} />
      {range(3).map((i) => (
        <g key={i}>
          <rect x={26 + i * 16} y={38 + i * 22} width={76} height={60} rx={7} fill={INK} fillOpacity={0.04 + i * 0.06} transform="translate(0 4)" />
          <Paper x={26 + i * 16} y={36 + i * 22} w={76} h={60} r={7} />
          <rect x={186 + i * 16} y={36 + i * 22} width={76} height={60} rx={7} fill={`color-mix(in oklab, var(--background) ${12 + i * 13}%, ${INK})`} />
        </g>
      ))}
      <Bar x={68} y={92} w={36} h={7} tone="ink" />
      <Rows x={68} y={106} w={[56, 40]} />
      <rect x={228} y={92} width={36} height={7} rx={3} className="fill-background" />
      <rect x={228} y={106} width={56} height={5} rx={2.5} className="fill-background" fillOpacity={0.5} />
      <rect x={228} y={117} width={40} height={5} rx={2.5} className="fill-background" fillOpacity={0.5} />
    </>
  ),
} satisfies ChapterArt
