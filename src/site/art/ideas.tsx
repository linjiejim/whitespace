import { Arrow, Bar, Dot, INK, Line, Mark, Paper, Press, Rows, Word, catVar, trace } from "./parts"

const SCALE = [8, 12, 18, 28, 42, 64]

/** Radix's twelve steps, as this drawing shows them: ten tints, then two that lean on the text colour. */
const STEP = [0.05, 0.1, 0.17, 0.24, 0.32, 0.41, 0.52, 0.66, 1, 1]

export const IDEAS = {
  "start/first-fix": (
    <>
      <Paper x={26} y={24} w={112} h={132}>
        <Bar x={48} y={36} w={68} h={7} tone="ink" color={catVar("red")} />
        <Bar x={36} y={50} w={92} h={5} tone="mid" />
        <Bar x={58} y={62} w={42} h={24} r={2} tone="ink" color={catVar("amber")} />
        <Bar x={42} y={93} w={82} h={5} tone="mid" />
        <Bar x={62} y={103} w={52} h={5} tone="mid" />
        <Bar x={34} y={121} w={38} h={24} r={12} tone="ink" color={catVar("green")} />
        <Bar x={80} y={116} w={52} h={20} r={1} tone="ink" color={catVar("blue")} />
      </Paper>
      <Arrow x={146} y={90} />
      <Paper x={182} y={24} w={112} h={132}>
        <Bar x={198} y={42} w={62} h={9} tone="ink" />
        <Rows x={198} y={60} w={[80, 66]} />
        <Rows x={198} y={90} w={[18, 18]} />
        <Rows x={226} y={90} w={[40, 32]} tone="mid" />
        <Press x={198} y={122} w={42} h={18} />
        <Press x={246} y={122} w={32} h={18} kind="outline" />
      </Paper>
    </>
  ),

  "systems/fewer-choices": (
    <>
      {SCALE.map((s, i) => {
        const x = 30 + SCALE.slice(0, i).reduce((a, b) => a + b, 0) + i * 18
        return (
          <g key={s}>
            <Bar x={x} y={124 - s} w={s} h={s} r={2} tone="ink" color={trace.gap} />
            {i < SCALE.length - 1 && <rect x={x + s + 5} y={124 - s - 3} width={8} height={s + 3} rx={2} fill="none" stroke={INK} strokeOpacity={0.3} strokeDasharray="2 2.5" />}
          </g>
        )
      })}
      <Line d="M22 130H298" tone="soft" />
    </>
  ),

  "systems/naming-values": (
    <>
      <Line d="M104 90C120 90 116 44 132 44M104 90H132M104 90C120 90 116 136 132 136" tone="soft" />
      <Line d="M196 44H222M196 90H222M196 136H222" tone="soft" />
      <Paper x={24} y={72} w={80} h={36}>
        <Dot x={44} y={90} r={9} tone="mid" />
        <Bar x={60} y={87} w={32} />
      </Paper>
      {["正文", "边框", "图标"].map((name, i) => (
        <g key={name}>
          <rect x={132} y={31 + i * 46} width={64} height={26} rx={13} fill={trace.gap} fillOpacity={0.14} />
          <Word x={164} y={44 + i * 46} size={13} middle color={trace.gap}>
            {name}
          </Word>
        </g>
      ))}
      <Rows x={230} y={36} w={[62, 44]} tone="mid" />
      <rect x={230} y={76} width={62} height={28} rx={6} fill="none" stroke={INK} strokeOpacity={0.44} strokeWidth={1.5} />
      <Line d="M242 122l4.6 9.4l10.4 1.5l-7.5 7.3l1.8 10.3l-9.3 -4.9l-9.3 4.9l1.8 -10.3l-7.5 -7.3l10.4 -1.5z" width={1.5} />
    </>
  ),

  "systems/color-roles": (
    <>
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={28 + i * 22} y={36} width={22} height={40} shapeRendering="crispEdges" fill={i < 9 ? trace.gap : `color-mix(in oklab, ${trace.gap} ${[80, 62, 34][i - 9]}%, ${INK})`} fillOpacity={STEP[i] ?? 1} />
      ))}
      <Line d="M61 82V104M149 82V104M215 82V104M281 82V104" tone="soft" />
      <rect x={43} y={108} width={36} height={24} rx={5} fill={trace.gap} fillOpacity={0.14} />
      <rect x={131} y={108} width={36} height={24} rx={5} fill="none" stroke={trace.gap} strokeOpacity={0.5} strokeWidth={1.75} />
      <rect x={197} y={108} width={36} height={24} rx={5} fill={trace.gap} />
      <Word x={281} y={120} size={22} weight={600} middle color={`color-mix(in oklab, ${trace.gap} 34%, ${INK})`}>
        字
      </Word>
      {(
        [
          [61, "底"],
          [149, "边框"],
          [215, "实心"],
          [281, "文字"],
        ] as const
      ).map(([x, name]) => (
        <Word key={name} x={x} y={149} size={11} middle tone="mid">
          {name}
        </Word>
      ))}
    </>
  ),

  "systems/consistent-not-uniform": (
    <>
      <Paper x={22} y={34} w={84} h={112}>
        <Rows x={34} y={70} w={[60, 60, 44, 60, 30]} tone="faint" gap={13} />
        <path d="M22 58V42a8 8 0 0 1 8 -8H98a8 8 0 0 1 8 8V58Z" fill={trace.gap} fillOpacity={0.22} />
        <Bar x={34} y={43} w={44} color={trace.gap} tone="ink" />
      </Paper>
      <Paper x={118} y={34} w={84} h={112}>
        <Rows x={130} y={48} w={[60, 44, 60, 60, 44, 60, 30]} tone="faint" gap={13} />
        <Paper x={128} y={62} w={64} h={54} r={6}>
          <Bar x={136} y={71} w={36} tone="ink" />
          <Bar x={136} y={83} w={46} h={5} />
          <Press x={136} y={96} w={22} h={12} r={3} kind="outline" />
          <Bar x={162} y={96} w={22} h={12} r={3} tone="ink" color={trace.bad} />
        </Paper>
      </Paper>
      <Paper x={214} y={34} w={84} h={112}>
        <Rows x={226} y={48} w={[60, 44, 60, 60, 44]} tone="faint" gap={13} />
        <Bar x={228} y={120} w={56} h={16} r={8} tone="ink" />
        <Mark x={237} y={128} ok r={4.5} />
        <rect x={246} y={126} width={28} height={4} rx={2} className="fill-background" />
      </Paper>
    </>
  ),

  "systems/primary-first": (
    <Paper x={52} y={20} w={216} h={140}>
      <Bar x={72} y={38} w={92} h={11} tone="ink" />
      <Rows x={72} y={60} w={[150, 128]} />
      <Rows x={72} y={90} w={[24, 24]} tone="faint" />
      <Rows x={104} y={90} w={[52, 40]} tone="faint" />
      <Press x={72} y={122} w={94} h={24} />
      <Press x={174} y={122} w={28} h={24} kind="outline" />
      <Dot x={226} y={134} r={2} tone="mid" />
      <Dot x={234} y={134} r={2} tone="mid" />
      <Dot x={242} y={134} r={2} tone="mid" />
    </Paper>
  ),

  "systems/certainty": (
    <>
      <Paper x={62} y={20} w={196} h={98}>
        <Bar x={80} y={36} w={84} h={9} tone="ink" />
        <Rows x={80} y={55} w={[150, 104]} />
        <Press x={132} y={86} w={50} h={22} kind="outline">
          留着
        </Press>
        <Bar x={190} y={86} w={50} h={22} r={5} tone="ink" color={trace.bad} />
        <Word x={215} y={97} size={11.5} middle className="fill-background">
          删除
        </Word>
      </Paper>
      <Bar x={98} y={132} w={124} h={28} r={14} tone="ink" />
      <rect x={114} y={143} width={52} height={6} rx={3} className="fill-background" fillOpacity={0.55} />
      <Word x={194} y={146} size={12} middle className="fill-background">
        撤销
      </Word>
    </>
  ),

  "systems/linear-redesign": (
    <>
      {Array.from({ length: 98 }, (_, i) => (
        <circle key={i} cx={30 + (i % 14) * 12} cy={54 + Math.floor(i / 14) * 12} r={3.6} fill={i % 5 === 2 ? trace.type : INK} fillOpacity={0.12 + ((i * 37) % 11) * 0.05} />
      ))}
      <Arrow x={204} y={90} w={26} />
      <Dot x={268} y={48} r={15} tone="soft" />
      <Dot x={268} y={90} r={15} color={trace.type} tone="ink" />
      <Dot x={268} y={132} r={15} tone="ink" />
    </>
  ),
}
