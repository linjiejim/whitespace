import { Bar, Dot, INK, Line, Paper, Press, Rows, type ChapterArt } from "jim-learn/kit/art"
import { trace } from "@/lab/colors"

export default {
  forms: (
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

  navigation: (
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

  overlays: (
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
} satisfies ChapterArt
