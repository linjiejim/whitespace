import { Bar, Dot, INK, Line, Paper, Press, Rows, Word, trace } from "./parts"

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

/** An ease-out: time runs to the right, how far along it is runs up. */
const eased = (p: number) => ({ x: 52 + 216 * p, y: 136 - 92 * (1 - (1 - p) ** 3) })

export const INTERACTION = {
  "feel/targets": (
    <>
      <Line d="M96 128C124 116 134 104 158 98" dash />
      <circle cx={206} cy={88} r={50} fill={trace.gap} fillOpacity={0.14} stroke={trace.gap} strokeWidth={1.5} strokeDasharray="4 4" />
      <Dot x={206} y={88} r={22} tone="ink" />
      <path d="M200 78.5v19l15 -9.5z" className="fill-background" />
      <path d="M74 112l23 9.5l-9.8 3.7l-3.8 9.8z" fill={INK} fillOpacity={0.88} stroke={INK} strokeOpacity={0.88} strokeWidth={2} strokeLinejoin="round" />
    </>
  ),

  "feel/response-time": (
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

  "feel/five-states": (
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

  "tasks/forms": (
    <Paper x={76} y={12} w={168} h={156}>
      <Bar x={94} y={26} w={34} h={5} tone="mid" />
      <rect x={94} y={36} width={132} height={22} rx={5} fill="none" stroke={INK} strokeOpacity={0.3} strokeWidth={1.25} />
      <Bar x={102} y={44.5} w={52} h={5} tone="ink" />
      <Bar x={94} y={70} w={42} h={5} tone="mid" />
      <rect x={94} y={80} width={132} height={22} rx={5} fill={trace.bad} fillOpacity={0.08} stroke={trace.bad} strokeWidth={1.5} />
      <Bar x={102} y={88.5} w={34} h={5} tone="ink" />
      <Dot x={97} y={111.5} r={3} color={trace.bad} tone="ink" />
      <Bar x={104} y={109} w={82} h={5} color={trace.bad} tone="mid" />
      <Press x={94} y={130} w={132} h={24} />
    </Paper>
  ),

  "tasks/navigation": (
    <>
      <Line d="M160 50V66M160 66H66V80M160 66H254V80M160 106V118M160 118H112V132M160 118H208V132" tone="soft" width={1.5} />
      <Line d="M160 50V80M160 106V118H208V132" tone="ink" width={2} />
      <Bar x={130} y={24} w={60} h={26} r={6} tone="ink" />
      <Bar x={36} y={80} w={60} h={26} r={6} />
      <Bar x={130} y={80} w={60} h={26} r={6} tone="ink" />
      <Bar x={224} y={80} w={60} h={26} r={6} />
      <Bar x={82} y={132} w={60} h={26} r={6} />
      <Bar x={178} y={132} w={60} h={26} r={6} color={trace.gap} tone="ink" />
      <circle cx={208} cy={145} r={4.5} className="fill-background" />
    </>
  ),

  "tasks/overlays": (
    <>
      <Paper x={26} y={16} w={176} h={100}>
        <Bar x={40} y={30} w={56} h={7} tone="mid" />
        <Rows x={40} y={48} w={[148, 120, 148, 90]} tone="faint" gap={14} h={6} />
      </Paper>
      <Paper x={74} y={44} w={156} h={86}>
        <Bar x={88} y={57} w={48} h={7} tone="mid" />
        <Rows x={88} y={75} w={[128, 100]} gap={13} />
      </Paper>
      <Paper x={122} y={74} w={168} h={90}>
        <Bar x={138} y={90} w={74} h={8} tone="ink" />
        <Rows x={138} y={108} w={[128, 86]} />
        <Press x={180} y={134} w={40} h={18} kind="outline" />
        <Press x={228} y={134} w={46} h={18} />
      </Paper>
    </>
  ),

  "finish/motion": (
    <>
      <Line d="M40 28V148H288" tone="soft" />
      <path d={range(41).map((i) => `${i ? "L" : "M"}${eased(i / 40).x} ${eased(i / 40).y.toFixed(1)}`).join("")} fill="none" stroke={trace.time} strokeWidth={2} strokeOpacity={0.5} />
      {range(7).map((i) => (
        <circle key={i} cx={eased(i / 6).x} cy={eased(i / 6).y} r={11} fill={trace.time} fillOpacity={0.12 + i * i * 0.0245} />
      ))}
    </>
  ),

  "finish/writing": (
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

  "finish/accessibility": (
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
}
