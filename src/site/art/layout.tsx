import { Arrow, Bar, Dot, Gap, INK, Line, Mark, Paper, Press, Rows, Word, catVar, trace } from "./parts"

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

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

const WEIGHT = [0.24, 0.42, 0.6, 0.8, 1]
const HUES = ["amber", "green", "pink", "blue", "purple"] as const
const WEEK = [38, 56, 30, 82, 48, 24, 62]

export const LAYOUT = {
  "principles/proximity": (
    <Paper x={84} y={14} w={152} h={152}>
      <Gap x={100} y={57} w={120} h={18} />
      <Gap x={100} y={107} w={120} h={18} />
      {[28, 78, 128].map((y, i) => (
        <g key={y}>
          <Bar x={100} y={y} w={[44, 56, 38][i]} h={7} tone="ink" />
          <Rows x={100} y={y + 12} w={[[104, 84], [112, 96], [92, 108]][i]} gap={9} />
        </g>
      ))}
    </Paper>
  ),

  "principles/alignment": (
    <Paper x={56} y={20} w={208} h={140}>
      <Bar x={82} y={36} w={78} h={10} tone="ink" />
      <Rows x={82} y={64} w={[86, 64, 96]} gap={18} h={6} />
      <Rows x={238} y={64} w={[34, 26, 40]} gap={18} h={6} tone="mid" end />
      <Bar x={82} y={128} w={30} h={8} tone="ink" />
      <Bar x={194} y={128} w={44} h={8} tone="ink" />
      <Line d="M82 10V170M238 10V170" color={trace.edge} width={1.5} dash />
    </Paper>
  ),

  "principles/repetition": range(3).map((i) => (
    <Paper key={i} x={24 + i * 94} y={26} w={84} h={128}>
      <Bar x={32 + i * 94} y={34} w={68} h={40} r={5} color={catVar((["blue", "amber", "green"] as const)[i])} tone="soft" />
      <Dot x={66 + i * 94} y={54} r={10} color={catVar((["blue", "amber", "green"] as const)[i])} tone="ink" />
      <Bar x={32 + i * 94} y={84} w={46} h={7} tone="ink" />
      <Rows x={32 + i * 94} y={98} w={[68, 54]} gap={9} />
      <Press x={32 + i * 94} y={124} w={38} h={18} kind={i === 1 ? "solid" : "outline"} />
    </Paper>
  )),

  "principles/contrast": (
    <>
      <Word x={72} y={134} size={124} weight={700}>
        大
      </Word>
      <Word x={222} y={132} size={22} weight={400} tone="mid">
        小
      </Word>
    </>
  ),

  "grid/margins": (
    <Paper x={94} y={12} w={132} h={156} r={4}>
      <path d="M94 12H226V168H94ZM120 38V142H200V38Z" fillRule="evenodd" fill={trace.gap} fillOpacity={0.2} />
      <Bar x={120} y={38} w={80} h={46} r={2} tone="mid" />
      <Bar x={120} y={94} w={52} h={8} tone="ink" />
      <Rows x={120} y={110} w={[80, 74, 80, 42]} gap={9} />
    </Paper>
  ),

  "grid/columns": (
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

  "grid/one-grid": (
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

  "grid/to-mobile": (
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

  // at one and a quarter times the sizes it names
  "type/type-scale": (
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

  "type/line-length": (
    <Paper x={40} y={18} w={240} h={144}>
      <Line d="M66 42H254M66 37V47M254 37V47" color={trace.type} width={1.5} />
      <Rows x={66} y={62} w={[188, 188, 188, 120]} gap={24} h={7} tone="mid" />
      <Line d="M258 90C268 98 262 101.5 246 101.5H80C64 101.5 58 105 57 111m-4.5 -4l4.5 5l4.5 -5" color={trace.type} width={1.5} dash={false} />
    </Paper>
  ),

  "type/paragraphs": (
    <Paper x={70} y={12} w={180} h={156}>
      <Rows x={92} y={26} w={[136, 128, 70]} />
      <Gap x={92} y={53} w={136} h={32} />
      <Bar x={92} y={85} w={72} h={10} tone="ink" />
      <Gap x={92} y={95} w={136} h={8} />
      <Rows x={92} y={103} w={[136, 130, 136, 124, 88]} />
    </Paper>
  ),

  "type/cjk-punctuation": (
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

  "type/mixed-script": (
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

  // the lower row is the upper one with its colour taken out, not greys picked to look right
  "color/lightness": HUES.map((hue, i) => (
    <g key={hue}>
      <Line d={`M${56 + i * 52} 84V103`} tone="soft" />
      <circle cx={56 + i * 52} cy={62} r={19} fill={catVar(hue)} fillOpacity={WEIGHT[i]} />
      <circle cx={56 + i * 52} cy={125} r={19} fill={`oklch(from ${catVar(hue)} l 0 h)`} fillOpacity={WEIGHT[i]} />
    </g>
  )),

  "color/contrast-ratio": (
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

  "color/one-accent": (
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

  "color/depth": (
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
}
