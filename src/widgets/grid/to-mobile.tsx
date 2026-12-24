import { Readout, Redesign, Tuner, defineRedesign, floor1 } from "@/lab"
import { BREAK, ClinicAt, ClinicPhone, DESK, PHONE, clinicBad, type Clinic } from "@/samples/clinic"

const smallest = (s: Clinic) => (s.squeezed ? (14 * PHONE.w) / DESK : 14)
const finger = (s: Clinic) => (s.squeezed ? (46 * PHONE.w) / DESK : s.tall ? 46 : 28)

const def = defineRedesign<Clinic>({
  title: "电脑上的页面，搬到手机上",
  width: PHONE.w,
  base: clinicBad,
  baseNote: "整页按比例缩小，什么都没少，什么都看不清。要两根手指放大，再左右挪着读。",
  steps: [
    { title: "字回到原来大小", note: "先把字恢复正常。两栏挤在一起，左边一行只剩四个字，导航也被切掉了。", change: (s) => void (s.squeezed = false) },
    { title: "改成一栏", note: "左右两栏变成上下。一行又读得顺了，代价是页面变长。", focus: ["about"], change: (s) => void (s.oneColumn = true) },
    { title: "要办的事提前", note: "页面一长，先后就要紧了。来的人多半是要约时间，把它提到介绍前面。", focus: ["slots"], change: (s) => void (s.taskFirst = true) },
    { title: "收起导航", note: "六个链接放不下，收进「菜单」。常去的地方正文里还有。", focus: ["menu"], change: (s) => void (s.menu = true) },
    { title: "按钮做大", note: "时间从一排小字变成两列大格子，高 46，手指一按就中。", focus: ["slots"], change: (s) => void (s.tall = true) },
    { title: "主按钮跟着走", note: "「约 14:00」固定在屏幕底下，滑到哪都在拇指边上。", say: "「约十四点」这个按钮固定在屏幕底下，滑到哪都在拇指边上。", focus: ["bar"], change: (s) => void (s.pinned = true) },
  ],
  render: (s) => <ClinicPhone s={s} />,
})

export const MobileRedesign = () => <Redesign def={def} show={[]} extra={{ label: "最小的字 / 时间格子多高", read: (s) => `${floor1(smallest(s))} / ${Math.round(finger(s))} px` }} />

export function WidthLab() {
  return (
    <Tuner
      title="拖窄这一页"
      hint="同一页两种应对：整个缩小，或者重新排。把宽度从 900 拖到 320。"
      width={900}
      minHeight={520}
      start={{ w: 760, how: "shrink" as string }}
      controls={[
        { kind: "slider", key: "w", label: "窗口宽", min: 320, max: 900, step: 10 },
        { kind: "choice", key: "how", label: "变窄时", options: [{ value: "shrink", label: "整页缩小" }, { value: "reflow", label: "重新排" }] },
      ]}
      columns={2}
      extra={(v) => (
        <>
          <Readout label="正文实际有多大" value={`${floor1(v.how === "shrink" ? (15 * v.w) / DESK : 15)} px`} />
          <Readout label="排成" value={v.how === "shrink" || v.w >= BREAK.two ? "两栏" : "一栏"} />
        </>
      )}
      render={(v) => (
        <div style={{ width: v.w, margin: "0 auto" }}>
          <ClinicAt w={v.w} reflow={v.how === "reflow"} />
        </div>
      )}
      remark={(v) => {
        if (v.how === "shrink") {
          const size = (15 * v.w) / DESK
          return size < 12 ? { tone: "bad", text: `正文缩到了 ${floor1(size)} px，比药盒说明书还小。` } : { tone: "neutral", text: "现在还看得清。继续往窄拖。" }
        }
        if (v.w >= BREAK.two) return { tone: "good", text: "地方够，两栏并排，字一直是 15。" }
        if (v.w >= BREAK.nav) return { tone: "good", text: `窄到 ${BREAK.two} 以下，两栏每行只剩十来个字，就在这里断开，改成一栏。` }
        return { tone: "good", text: `窄到 ${BREAK.nav} 以下，六个链接一行放不下，收进菜单。断在哪是内容说了算，不是某款手机。` }
      }}
    />
  )
}
