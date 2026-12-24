import { Arrow, Bar, Paper, Press, Rows, catVar, type ChapterArt } from "jim-learn/kit/art"

export default {
  "first-fix": (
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
} satisfies ChapterArt
