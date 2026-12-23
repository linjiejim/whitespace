import * as React from "react"
import { Artboard, ControlField, Lab, LabControls, LabNote, LabReadouts, LabStage, Readout, Redesign, Segmented, Sorter, defineRedesign, trace } from "@/lab"
import { Downstream, NoteCard, PROJECTS, impact, noteBad, noteMoves, type Note, type Plan } from "@/samples/release"

const PLANS: { value: Plan; label: string; says: string; tone: "good" | "warn" | "bad" }[] = [
  { value: "default", label: "直接改掉", tone: "bad", says: "上游改了一行，下游两个项目编译不过，九个项目的按钮自己矮了一截。他们只是想修另一个小毛病才升级的。" },
  { value: "option", label: "加个新选项，默认不变", tone: "good", says: "谁都没受影响，想要新高度的自己打开。代价是老样子还留着，时间长了选项会越积越多。" },
  { value: "soon", label: "先预告，下个大版本再改", tone: "good", says: "这一版两种都能用，用旧写法的会看到提醒。给人留了时间，到下个大版本再一起改干净。" },
]

export function BlastLab() {
  const [plan, setPlan] = React.useState<Plan>("default")
  const now = PLANS.find((p) => p.value === plan)!
  const count = (k: string) => PROJECTS.filter((p) => impact(plan, p.how) === k).length
  return (
    <Lab title="按钮矮两像素，谁会受影响" hint="上游要把按钮从 34 改成 32。十二个项目在用它，用法各不相同。换三种改法看看。" onReset={() => setPlan("default")}>
      <LabControls columns={1}>
        <ControlField label="怎么改">
          <Segmented size="sm" aria-label="怎么改" className="max-w-full overflow-x-auto" value={plan} onValueChange={(v) => setPlan(v as Plan)} options={PLANS.map(({ value, label }) => ({ value, label }))} />
        </ControlField>
      </LabControls>
      <LabStage>
        <Artboard width={560} label="十二个下游项目">
          <Downstream plan={plan} />
        </Artboard>
      </LabStage>
      <LabReadouts>
        <Readout label="编译不过" value={`${count("break")} 个`} color={trace.bad} />
        <Readout label="样子变了" value={`${count("look")} 个`} color={trace.contrast} />
        <Readout label="没有感觉" value={`${count("same")} 个`} color={trace.good} />
      </LabReadouts>
      <LabNote tone={now.tone}>{now.says}</LabNote>
    </Lab>
  )
}

const def = defineRedesign<Note>({
  title: "一条更新说明，写给要升级的人",
  width: 440,
  base: noteBad,
  baseNote: "「优化若干」「已知问题」。看完不知道该不该升，也不知道升了会坏什么，于是谁也不升。",
  steps: [
    { title: "说看得见的", note: "每条写成用的人会感觉到的变化。内部怎么重构的，和他没有关系，删掉。", focus: ["l0", "l1", "l2"], change: noteMoves.say },
    { title: "版本号说真话", note: "有人会因此编译不过，那就是大版本。第三位数字留给放心升的修补。", focus: ["ver"], change: noteMoves.number },
    { title: "写明要做什么", note: "升级的人最怕漏了什么。把要改的那一行写出来，旧的长什么样，改成什么样。", focus: ["act"], change: noteMoves.act },
    { title: "也说不变的", note: "多数人只想确认一件事：我会不会受影响。直接告诉他。", focus: ["same"], change: noteMoves.same },
    { title: "一句话开头", note: "最上面用一句话说这一版带来了什么。很多人只看这一句。", focus: ["head"], change: noteMoves.head },
  ],
  render: (s) => <NoteCard s={s} />,
})

export const NoteRedesign = () => <Redesign def={def} show={[]} />

export const VersionSorter = () => (
  <Sorter
    title="该升哪一位"
    hint="版本号三位：大、小、修补。"
    groups={["大", "小", "修补"]}
    items={[
      { text: "菜单在手机上被截掉一半，修好了", group: 2, why: "坏的变好，用的人什么都不用改。" },
      { text: "新增一套「高可读」主题", group: 1, why: "多了东西，不用它的人没有感觉。" },
      { text: "把 isDanger 改名叫 variant=\"destructive\"，旧名字删掉", group: 0, why: "写着旧名字的项目会编译不过。改名也是破坏。" },
      { text: "默认强调色从蓝换成黑", group: 0, why: "代码不会报错，可是所有没改过默认值的产品一夜之间变了样。对设计系统来说，这也算破坏。" },
      { text: "给弹框加了一个可以不传的参数", group: 1, why: "可以不传，老代码照常跑。" },
    ]}
  />
)
