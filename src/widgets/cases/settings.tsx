import { Redesign, Sorter, defineRedesign } from "@/lab"
import { SettingsPage, settingsBad, shownOf, type Settings } from "@/samples/case-settings"

const def = defineRedesign<Settings>({
  title: "一页设置，从工程师的顺序到人的顺序",
  width: 460,
  base: settingsBad,
  baseNote: "九项按开发的先后排着，「注销」夹在同步和人脸中间，按钮叫「执行」。想关掉通知的人，得从头读到尾。",
  steps: [
    { title: "先分组", note: "照片、提醒、账号，三组。来的人带着一个念头，先找组，再找项。", focus: ["g0", "g1", "g2"], change: (s) => void (s.grouped = true) },
    { title: "说他的话", note: "「WiFi Only 同步模式」变成「只用无线网上传」。名字写开了以后会怎样。", focus: ["sync", "face", "push"], change: (s) => void (s.words = true) },
    { title: "藏起两项", note: "下载线路、错误记录，正常人一辈子不会碰，收进「高级」或干脆自动。九项剩七项。", change: (s) => void (s.trim = true) },
    { title: "给对的控件", note: "是和否用开关，一眼看出现在是哪种；几选一写出选中的是什么，不写「3」。", focus: ["sync", "qual"], change: (s) => void (s.controls = true) },
    { title: "补一句后果", note: "只在猜不到的地方补：会不会花流量，照片会不会传出去。猜得到的不写。", focus: ["sync", "face", "qual"], change: (s) => void (s.notes = true) },
    { title: "危险的隔开", note: "删除账号单独框起来，放最底下，用红字。别让它和「退出登录」长得一样。", focus: ["danger"], change: (s) => void (s.danger = true) },
    { title: "不用保存", note: "开关拨一下就算数。留着保存按钮，总有人改完直接走了。", focus: ["save"], change: (s) => void (s.save = "now") },
  ],
  render: (s) => <SettingsPage s={s} />,
})

export const SettingsRedesign = () => <Redesign def={def} show={[]} extra={{ label: "要看几项", read: (s) => `${shownOf(s)} 项` }} />

export const SaveSorter = () => (
  <Sorter
    title="马上生效，还是点了保存才算"
    groups={["马上生效", "点了才算"]}
    items={[
      { text: "打开「新照片提醒」", group: 0, why: "一个开关，改错了再拨回来，不用多点一下。" },
      { text: "改昵称和签名", group: 1, why: "打到一半的字不该让别人看见。写完了自己点。" },
      { text: "切换深色模式", group: 0, why: "要当场看到效果才知道喜不喜欢。" },
      { text: "收款账户：户名、银行、卡号", group: 1, why: "几项凑齐才有意义，改一半生效会出事。最好还让人核对一遍。" },
      { text: "删除账号", group: 1, why: "点了还不算，要写明后果，再确认一次。" },
    ]}
  />
)
