import { Arrow, Bar, Dot, Line, Paper, Rows, range, type ChapterArt } from "jim-learn/kit/art"
import { trace } from "@/lab/colors"

/** One spread of `grid/one-grid`: the same three by six cells, filled another way. Cells are 16 × 14. */
function Spread({ x, blocks, lines }: { x: number; blocks: [number, number, number, number][]; lines: [number, number, number][] }) {
  return (
    <Paper x={x} y={38} w={64} h={104} r={4}>
      <g opacity={0.45}>
        <Line d={`M${x + 24} 46V134M${x + 40} 46V134${range(5).map((i) => `M${x + 8} ${60.6 + i * 14.6}h48`).join("")}`} color={trace.edge} width={0.75} />
      </g>
      {blocks.map(([c, r, w, h], i) => (
        <Bar key={i} x={x + 8 + c * 16} y={46 + r * 14.6} w={w * 16} h={h * 14.6} r={1} tone="ink" />
      ))}
      {lines.map(([c, r, w], i) => (
        <Rows key={i} x={x + 9 + c * 16} y={49 + r * 14.6} w={[w * 16 - 2, w * 16 - 6]} gap={6} h={3} tone="mid" />
      ))}
    </Paper>
  )
}

export default {
  margins: (
    <Paper x={94} y={12} w={132} h={156} r={4}>
      <path d="M94 12H226V168H94ZM120 38V142H200V38Z" fillRule="evenodd" fill={trace.gap} fillOpacity={0.2} />
      <Bar x={120} y={38} w={80} h={46} r={2} tone="mid" />
      <Bar x={120} y={94} w={52} h={8} tone="ink" />
      <Rows x={120} y={110} w={[80, 74, 80, 42]} gap={9} />
    </Paper>
  ),

  columns: (
    <Paper x={24} y={18} w={272} h={144}>
      {range(12).map((i) => (
        <rect key={i} x={36 + i * 21} y={18} width={17} height={144} fill={trace.edge} fillOpacity={0.14} />
      ))}
      {/* nine and three, then three four times: each block starts and ends with a column */}
      {(
        [
          [0, 9, 34, 56],
          [9, 3, 34, 56],
          [0, 3, 98, 48],
          [3, 3, 98, 48],
          [6, 3, 98, 48],
          [9, 3, 98, 48],
        ] as const
      ).map(([from, span, y, h], i) => (
        <g key={i}>
          <rect x={36 + from * 21} y={y} width={span * 21 - 4} height={h} rx={3} className="fill-popover" />
          <Bar x={36 + from * 21} y={y} w={span * 21 - 4} h={h} r={3} tone={i === 0 ? "ink" : "mid"} />
        </g>
      ))}
    </Paper>
  ),

  "one-grid": (
    <>
      <Spread
        x={20}
        blocks={[[0, 0, 3, 3]]}
        lines={[
          [0, 3, 2],
          [0, 4, 2],
          [2, 3, 1],
        ]}
      />
      <Spread
        x={92}
        blocks={[[1, 0, 2, 6]]}
        lines={[
          [0, 0, 1],
          [0, 4, 1],
          [0, 5, 1],
        ]}
      />
      <Spread
        x={164}
        blocks={[
          [0, 0, 3, 1],
          [2, 4, 1, 2],
        ]}
        lines={[
          [0, 2, 2],
          [0, 3, 2],
          [0, 4, 2],
        ]}
      />
      <Spread x={236} blocks={[[0, 0, 3, 5]]} lines={[[0, 5, 2]]} />
    </>
  ),

  "to-mobile": (
    <>
      <Paper x={22} y={32} w={164} h={116}>
        <Line d="M22 48H186" tone="soft" />
        <Dot x={32} y={40} r={2.5} />
        <Dot x={41} y={40} r={2.5} />
        <Dot x={50} y={40} r={2.5} />
        <Bar x={34} y={58} w={88} h={50} r={4} tone="soft" />
        <Bar x={130} y={58} w={44} h={50} r={4} tone="ink" color={trace.gap} />
        <Bar x={34} y={116} w={140} h={20} r={4} tone="faint" />
      </Paper>
      <Arrow x={196} y={90} w={24} />
      <Paper x={232} y={18} w={66} h={144} r={12}>
        <Bar x={252} y={25} w={26} h={4} />
        <Bar x={240} y={36} w={50} h={34} r={4} tone="ink" color={trace.gap} />
        <Bar x={240} y={76} w={50} h={44} r={4} tone="soft" />
        <Bar x={240} y={126} w={50} h={24} r={4} tone="faint" />
      </Paper>
    </>
  ),

  // at one and a quarter times the sizes it names,
} satisfies ChapterArt
