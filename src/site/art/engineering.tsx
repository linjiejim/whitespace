import { Arrow, Bar, Dot, INK, Line, Mark, Paper, Press, Rows, Word, catVar, trace } from "./parts"

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

export const ENGINEERING = {
  "tokens/values-to-variables": (
    <Paper x={34} y={18} w={252} h={144}>
      {(
        [
          ["13px", "--space"],
          ["7px", "--radius"],
          ["500", "--weight"],
        ] as const
      ).map(([raw, name], i) => (
        <g key={name}>
          <Word x={98} y={50 + i * 40} size={16} mono middle tone="mid">
            {raw}
          </Word>
          <Line d={`M${98 - raw.length * 5.4} ${51 + i * 40}h${raw.length * 10.8}`} tone="mid" width={1.5} />
          <Arrow x={132} y={50 + i * 40} w={20} />
          <rect x={168} y={36 + i * 40} width={98} height={28} rx={6} fill={trace.gap} fillOpacity={0.14} />
          <Word x={217} y={50 + i * 40} size={14.5} mono middle color={trace.gap}>
            {name}
          </Word>
        </g>
      ))}
    </Paper>
  ),

  "tokens/five-themes": (
    <>
      <rect x={18} y={44} width={52} height={92} className="fill-popover" stroke={INK} strokeOpacity={0.2} />
      <Line d="M26 84H62M26 87H62" tone="mid" width={0.8} />
      <text x={44} y={74} fontSize={24} textAnchor="middle" fill={INK} style={{ fontFamily: "Georgia, 'Songti SC', serif" }}>
        Aa
      </text>
      <Rows x={26} y={95} w={[36, 30]} h={3} gap={7} tone="mid" />
      <Bar x={26} y={116} w={36} h={12} r={0} tone="ink" />

      <rect x={76} y={44} width={52} height={92} rx={2} fill={INK} fillOpacity={0.92} />
      <text x={102} y={73} fontSize={20} fontWeight={600} textAnchor="middle" className="fill-background font-mono">
        Aa
      </text>
      <rect x={84} y={84} width={36} height={3} className="fill-background" fillOpacity={0.4} />
      <rect x={84} y={92} width={26} height={3} className="fill-background" fillOpacity={0.4} />
      <rect x={84} y={116} width={36} height={12} rx={1} fill={trace.good} />

      <rect x={134} y={44} width={52} height={92} rx={16} fill={catVar("pink")} fillOpacity={0.18} />
      <text x={160} y={74} fontSize={22} fontWeight={700} textAnchor="middle" fill={catVar("pink")}>
        Aa
      </text>
      <Rows x={143} y={86} w={[34, 26]} h={4} gap={8} color={catVar("pink")} tone="mid" />
      <Bar x={143} y={113} w={34} h={14} r={7} color={catVar("pink")} tone="ink" />

      <rect x={196} y={48} width={48} height={90} fill={INK} fillOpacity={0.9} />
      <rect x={192} y={44} width={48} height={90} className="fill-popover" stroke={INK} strokeWidth={2.5} />
      <text x={216} y={74} fontSize={22} fontWeight={800} textAnchor="middle" fill={INK}>
        Aa
      </text>
      <Rows x={200} y={86} w={[32, 24]} h={4} gap={8} tone="ink" />
      <rect x={200} y={112} width={32} height={14} fill={catVar("amber")} stroke={INK} strokeWidth={2} />

      <rect x={250} y={44} width={52} height={92} rx={5} className="fill-popover" stroke={INK} strokeOpacity={0.9} strokeWidth={1.5} />
      <text x={276} y={78} fontSize={29} fontWeight={700} textAnchor="middle" fill={INK}>
        Aa
      </text>
      <Rows x={258} y={87} w={[36, 28]} h={6} gap={10} tone="ink" />
      <Bar x={258} y={111} w={36} h={17} r={4} color={trace.gap} tone="ink" />
    </>
  ),

  "tokens/component-api": (
    <>
      <Paper x={24} y={26} w={150} h={128}>
        {["种类", "大小", "状态"].map((name, i) => (
          <g key={name}>
            <Word x={38} y={56 + i * 36} size={12} tone="mid">
              {name}
            </Word>
            <Bar x={74} y={42 + i * 36} w={86} h={20} r={6} tone="faint" />
            <rect x={76 + [28, 0, 56][i]} y={44 + i * 36} width={26} height={16} rx={4} fill={INK} fillOpacity={0.88} />
            {range(3).map((k) => (
              <Dot key={k} x={89 + k * 28} y={52 + i * 36} r={k === [1, 0, 2][i] ? 0 : 2.5} tone="mid" />
            ))}
          </g>
        ))}
      </Paper>
      <Arrow x={186} y={90} w={24} />
      <Bar x={224} y={70} w={74} h={40} r={9} tone="ink" />
      <rect x={241} y={87} width={40} height={6} rx={3} className="fill-background" />
    </>
  ),

  "tokens/variants": (
    <>
      {range(4).map((c) =>
        range(3).map((r) => {
          const w = [58, 46, 34][r]
          const h = [30, 23, 17][r]
          const x = 56 + c * 69 - w / 2
          const y = [46, 94, 136][r] - h / 2
          return <rect key={`${c}${r}`} x={x} y={y} width={w} height={h} rx={5} fill={c === 1 ? "none" : c === 3 ? trace.bad : INK} fillOpacity={[0.88, 0, 0.14, 1][c]} stroke={c === 1 ? INK : "none"} strokeOpacity={0.5} strokeWidth={1.5} />
        }),
      )}
      {range(4).map((c) =>
        range(3).map((r) => {
          const w = [30, 24, 18][r]
          return <rect key={`${c}${r}`} x={56 + c * 69 - w / 2} y={[46, 94, 136][r] - 2} width={w} height={4} rx={2} fill={c === 0 || c === 3 ? undefined : INK} fillOpacity={c === 0 || c === 3 ? 1 : 0.7} className={c === 0 || c === 3 ? "fill-background" : undefined} />
        }),
      )}
    </>
  ),

  "pipeline/design-to-code": (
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

  "pipeline/automated-checks": (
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

  "pipeline/upgrading": (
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

  "pipeline/review-ai-ui": (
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
}
