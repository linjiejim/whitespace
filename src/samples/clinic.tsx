import { GLIDE, Stack, T } from "./parts"
import { GREY, INK, LINE, PAPER, TINT, body, meta, solid, title } from "./look"

/** A pet clinic's booking page on a phone: first the desktop page squeezed in, then a page made for the phone. */
export type Clinic = {
  /** The desktop page, all of it, drawn small. */
  squeezed: boolean
  oneColumn: boolean
  /** What to do comes before what to know. */
  taskFirst: boolean
  menu: boolean
  tall: boolean
  pinned: boolean
}

export const clinicBad: Clinic = { squeezed: true, oneColumn: false, taskFirst: false, menu: false, tall: false, pinned: false }

const NAV = ["首页", "预约", "医生", "价格", "住院", "联系我们"]
const SLOTS = ["9:30", "10:15", "14:00", "15:30"]
const PRICE = [["普通门诊", "60 元"], ["疫苗（含检查）", "120 元"], ["洗牙", "380 元起"]]

const Nav = ({ menu }: { menu: boolean }) => (
  <div data-k="nav" data-fill="" style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 16px", borderBottom: `1px solid ${LINE}`, background: PAPER, overflow: "hidden" }}>
    <T s={{ size: 15, weight: 600, color: INK }} style={{ whiteSpace: "nowrap" }}>小爪诊所</T>
    {menu ? (
      <T k="menu" s={{ size: 14, weight: 500, color: INK, pad: [10, 4] }} style={{ marginLeft: "auto" }}>☰ 菜单</T>
    ) : (
      NAV.map((n) => <T key={n} s={{ size: 14, color: GREY }} style={{ whiteSpace: "nowrap" }}>{n}</T>)
    )}
  </div>
)

const Slots = ({ tall, wide, button = true }: { tall: boolean; wide: boolean; button?: boolean }) => (
  <Stack gaps={10}>
    <T s={title(17)}>明天还有这些时间</T>
    <div data-k="slots" style={{ display: "grid", gridTemplateColumns: tall ? "1fr 1fr" : "repeat(4, auto)", justifyContent: tall ? undefined : "start", gap: 8 }}>
      {SLOTS.map((t, i) => (
        <T key={t} s={{ size: tall ? 16 : 14, color: i === 2 ? PAPER : INK, bg: i === 2 ? INK : PAPER, border: i === 2 ? INK : "#C9C9C9", pad: tall ? [11, 0] : [4, 8], radius: 8 }} style={{ textAlign: "center" }}>{t}</T>
      ))}
    </div>
    {button && <T k="book" s={{ ...solid(), pad: tall ? [12, 18] : [5, 12], size: tall ? 16 : 14 }} style={{ textAlign: "center", display: wide ? "block" : "inline-block" }}>约 14:00</T>}
  </Stack>
)

const About = () => (
  <Stack gaps={6}>
    <T s={title(17)}>关于诊所</T>
    <T k="about" s={{ ...body(15), lh: 1.65 }}>开在菜市场后面的第九年。猫和狗分开候诊，怕生的可以先在车里等，到号了我们打电话。</T>
  </Stack>
)

const Prices = () => (
  <Stack gaps={8}>
    <T s={title(17)}>价格</T>
    {PRICE.map(([n, p]) => (
      <div key={n} style={{ display: "flex", justifyContent: "space-between", gap: 12, borderTop: `1px solid ${LINE}`, paddingTop: 8 }}>
        <T s={{ size: 15, color: INK }}>{n}</T>
        <T s={{ size: 15, color: INK }}>{p}</T>
      </div>
    ))}
  </Stack>
)

export const PHONE = { w: 360, h: 640 }
/** The width the desktop page was drawn for. */
export const DESK = 900

export function ClinicPhone({ s }: { s: Clinic }) {
  const shrink = PHONE.w / DESK
  const columns = (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: s.squeezed ? 40 : 14, padding: s.squeezed ? 40 : 16 }}>
      <Stack gaps={24}>
        <div><T s={title(s.squeezed ? 32 : 20)}>给猫狗看病，慢慢来</T><T s={meta(14)}>周一到周六 9:00–18:00</T></div>
        <About />
      </Stack>
      <Stack gaps={24}>
        <Prices />
        <Slots tall={s.squeezed} wide />
      </Stack>
    </div>
  )
  const head = <div><T k="head" s={title(24)}>给猫狗看病，慢慢来</T><T k="hours" s={meta(14)} style={{ marginTop: 4 }}>周一到周六 9:00–18:00</T></div>
  const stack = s.taskFirst
    ? [head, <Slots key="s" tall={s.tall} wide={s.tall} button={!s.pinned} />, <About key="a" />, <Prices key="p" />]
    : [head, <About key="a" />, <Prices key="p" />, <Slots key="s" tall={s.tall} wide={s.tall} button={!s.pinned} />]
  return (
    <div data-fill="" style={{ position: "relative", height: PHONE.h, background: PAPER, border: "8px solid #22252B", borderRadius: 34, overflow: "hidden", transition: GLIDE }}>
      {s.squeezed ? (
        <div style={{ width: DESK - 16 / shrink, zoom: shrink }}>
          <Nav menu={false} />
          {columns}
        </div>
      ) : (
        <>
          <Nav menu={s.menu} />
          {s.oneColumn ? <Stack gaps={28} style={{ padding: "20px 16px" }}>{stack}</Stack> : columns}
        </>
      )}
      {s.pinned && (
        <div data-k="bar" data-fill="" style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: PAPER, borderTop: `1px solid ${LINE}`, padding: "12px 16px 20px" }}>
          <T k="book" s={{ ...solid(), size: 16, pad: [12, 18] }} style={{ textAlign: "center" }}>约 14:00</T>
        </div>
      )}
    </div>
  )
}

/** The same page at any width: shrunk whole, or laid out again where the content stops fitting. */
export function ClinicAt({ w, reflow }: { w: number; reflow: boolean }) {
  if (!reflow) {
    const z = w / DESK
    return (
      <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 10, overflow: "hidden" }}>
        <div style={{ width: DESK, zoom: z }}><Wide two nav /></div>
      </div>
    )
  }
  return (
    <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 10, overflow: "hidden" }}>
      <Wide two={w >= BREAK.two} nav={w >= BREAK.nav} />
    </div>
  )
}

/** Where the content itself stops fitting: two columns under 640, six links under 520. */
export const BREAK = { two: 640, nav: 520 }

function Wide({ two, nav }: { two: boolean; nav: boolean }) {
  const head = <div><T s={title(two ? 32 : 24)}>给猫狗看病，慢慢来</T><T s={meta(14)}>周一到周六 9:00–18:00</T></div>
  return (
    <>
      <Nav menu={!nav} />
      {two ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, padding: 32 }}>
          <Stack gaps={24}>{head}<About /></Stack>
          <Stack gaps={24}><Slots tall wide /><Prices /></Stack>
        </div>
      ) : (
        <Stack gaps={24} style={{ padding: "20px 16px", background: TINT }}>{head}<Slots tall wide /><About /><Prices /></Stack>
      )}
    </>
  )
}
