import { Bar, Dot, Gap, Line, Paper, Press, Rows, Word, catVar, range, type ChapterArt } from "jim-learn/kit/art"
import { trace } from "@/lab/colors"

export default {
  proximity: (
    <Paper x={84} y={14} w={152} h={152}>
      <Gap x={100} y={57} w={120} h={18} color={trace.gap} />
      <Gap x={100} y={107} w={120} h={18} color={trace.gap} />
      {[28, 78, 128].map((y, i) => (
        <g key={y}>
          <Bar x={100} y={y} w={[44, 56, 38][i]} h={7} tone="ink" />
          <Rows x={100} y={y + 12} w={[[104, 84], [112, 96], [92, 108]][i]} gap={9} />
        </g>
      ))}
    </Paper>
  ),

  alignment: (
    <Paper x={56} y={20} w={208} h={140}>
      <Bar x={82} y={36} w={78} h={10} tone="ink" />
      <Rows x={82} y={64} w={[86, 64, 96]} gap={18} h={6} />
      <Rows x={238} y={64} w={[34, 26, 40]} gap={18} h={6} tone="mid" end />
      <Bar x={82} y={128} w={30} h={8} tone="ink" />
      <Bar x={194} y={128} w={44} h={8} tone="ink" />
      <Line d="M82 10V170M238 10V170" color={trace.edge} width={1.5} dash />
    </Paper>
  ),

  repetition: range(3).map((i) => (
    <Paper key={i} x={24 + i * 94} y={26} w={84} h={128}>
      <Bar x={32 + i * 94} y={34} w={68} h={40} r={5} color={catVar((["blue", "amber", "green"] as const)[i])} tone="soft" />
      <Dot x={66 + i * 94} y={54} r={10} color={catVar((["blue", "amber", "green"] as const)[i])} tone="ink" />
      <Bar x={32 + i * 94} y={84} w={46} h={7} tone="ink" />
      <Rows x={32 + i * 94} y={98} w={[68, 54]} gap={9} />
      <Press x={32 + i * 94} y={124} w={38} h={18} kind={i === 1 ? "solid" : "outline"} />
    </Paper>
  )),

  contrast: (
    <>
      <Word x={72} y={134} size={124} weight={700}>
        大
      </Word>
      <Word x={222} y={132} size={22} weight={400} tone="mid">
        小
      </Word>
    </>
  ),
} satisfies ChapterArt
