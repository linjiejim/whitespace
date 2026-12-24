import { Bar, Dot, INK, Line, Paper, Press, Rows, Word, catVar, trace } from "./parts"

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

/** An iron kettle, side on: handle, lid, body, spout. */
function Kettle({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={INK} fillOpacity={0.88}>
      <path d="M-27 -12C-30 -52 30 -52 27 -12" fill="none" stroke={INK} strokeOpacity={0.88} strokeWidth={4} strokeLinecap="round" />
      <path d="M-34 6C-34 -18 -18 -20 0 -20S34 -18 34 6C34 26 22 34 0 34S-34 26 -34 6Z" />
      <path d="M31 -6C40 -8 42 -18 50 -21L54 -15C48 -10 46 8 33 12Z" />
      <circle cx={0} cy={-24} r={4.5} />
    </g>
  )
}

function Toggle({ x, y, on }: { x: number; y: number; on?: boolean }) {
  return (
    <>
      <Bar x={x} y={y} w={24} h={14} r={7} tone={on ? "ink" : "soft"} />
      <circle cx={x + (on ? 17 : 7)} cy={y + 7} r={5} className="fill-background" />
    </>
  )
}

export const PRACTICE = {
  "cases/article": (
    <Paper x={64} y={12} w={192} h={156} r={4}>
      <Bar x={92} y={28} w={118} h={11} tone="ink" />
      <Bar x={92} y={46} w={54} h={5} tone="soft" />
      <Rows x={92} y={64} w={[136, 128, 136, 84]} gap={9} />
      <Bar x={92} y={104} w={3} h={24} r={1.5} tone="ink" />
      <Rows x={104} y={107} w={[108, 78]} gap={12} h={6} tone="mid" />
      <Rows x={92} y={138} w={[136, 112]} gap={9} />
    </Paper>
  ),

  "cases/settings": (
    <>
      {[16, 78].map((y, g) => (
        <Paper key={y} x={66} y={y} w={188} h={56}>
          <Line d={`M80 ${y + 28}H254`} tone="faint" />
          <Bar x={80} y={y + 11} w={[62, 76][g]} tone="mid" />
          <Bar x={80} y={y + 39} w={[84, 54][g]} tone="mid" />
          <Toggle x={218} y={y + 7} on={g === 0} />
          <Toggle x={218} y={y + 35} on={g === 1} />
        </Paper>
      ))}
      <Paper x={66} y={140} w={188} h={26}>
        <Bar x={80} y={150} w={48} color={trace.bad} tone="ink" />
      </Paper>
    </>
  ),

  "cases/admin-list": (
    <Paper x={24} y={20} w={272} h={140}>
      <Rows x={40} y={33} w={[30]} tone="faint" />
      <Rows x={136} y={33} w={[26]} tone="faint" />
      <Rows x={280} y={33} w={[30]} tone="faint" end />
      <rect x={24} y={71} width={272} height={23} fill={INK} fillOpacity={0.06} />
      {range(5).map((i) => (
        <g key={i}>
          <Line d={`M24 ${48 + i * 23}H296`} tone="faint" />
          <Bar x={40} y={56.5 + i * 23} w={[66, 48, 76, 58, 44][i]} h={6} tone="mid" />
          <Dot x={140} y={59.5 + i * 23} r={4} color={[trace.good, trace.contrast, trace.good, trace.good, trace.contrast][i]} tone="ink" />
          <Bar x={150} y={57 + i * 23} w={28} h={5} />
          <Bar x={280 - [30, 46, 22, 36, 28][i]} y={56 + i * 23} w={[30, 46, 22, 36, 28][i]} h={7} tone="ink" />
        </g>
      ))}
    </Paper>
  ),

  "cases/product": (
    <Paper x={26} y={20} w={268} h={140}>
      <path d="M26 28a8 8 0 0 1 8 -8H158V160H34a8 8 0 0 1 -8 -8Z" fill={catVar("amber")} fillOpacity={0.16} />
      <Kettle x={88} y={96} />
      <Bar x={176} y={38} w={86} h={9} tone="ink" />
      <Bar x={176} y={54} w={60} h={5} />
      <Word x={176} y={91} size={22} weight={700}>
        ¥309
      </Word>
      {range(3).map((i) => (
        <circle key={i} cx={182 + i * 20} cy={107} r={6} fill={[INK, catVar("amber"), catVar("teal")][i]} fillOpacity={0.88} />
      ))}
      <Press x={176} y={126} w={100} h={22} />
    </Paper>
  ),

  "cases/mobile-detail": (
    <Paper x={112} y={10} w={96} h={160} r={14}>
      <path d="M112 66V24a14 14 0 0 1 14 -14H194a14 14 0 0 1 14 14V66Z" fill={trace.good} fillOpacity={0.16} />
      <path d="M112 66L138 34L156 54L176 26L208 66Z" fill={trace.good} fillOpacity={0.55} />
      {range(3).map((i) => (
        <g key={i}>
          <Bar x={122 + i * 27} y={77} w={20} h={9} tone="ink" />
          <Bar x={122 + i * 27} y={90} w={14} h={4} />
        </g>
      ))}
      {/* what a thumb reaches */}
      <path d="M132 170A76 76 0 0 1 208 94V156a14 14 0 0 1 -14 14Z" fill={trace.gap} fillOpacity={0.2} />
      <path d="M132 170A76 76 0 0 1 208 94" fill="none" stroke={trace.gap} strokeWidth={1.5} strokeDasharray="4 4" />
      <Rows x={122} y={106} w={[76, 60, 68]} gap={9} h={4} />
      <Press x={122} y={138} w={76} h={22} r={7} />
    </Paper>
  ),

  "cases/dashboard": (
    <Paper x={28} y={18} w={264} h={144}>
      <Bar x={44} y={34} w={46} h={5} tone="mid" />
      <Word x={44} y={71} size={28} weight={700}>
        18,240
      </Word>
      <Line d="M44 134L62 124L80 128L98 110L116 116L134 96" color={trace.time} width={2.25} />
      <Dot x={134} y={96} r={4.5} color={trace.time} tone="ink" />
      <Line d="M44 144H140" tone="faint" />
      <Line d="M160 32V148" tone="faint" />
      {[92, 66, 44, 26].map((w, i) => (
        <g key={w}>
          <Bar x={176} y={36 + i * 29} w={[34, 26, 38, 22][i]} h={5} />
          <Bar x={176} y={45 + i * 29} w={w} h={10} r={2} tone={i === 0 ? "ink" : "mid"} />
        </g>
      ))}
    </Paper>
  ),
}
