import { Redesign, Sorter, Tuner, defineRedesign } from "@/lab"
import { BigPair, MixedCard, mixedBad, type Mixed } from "@/samples/spec"

const def = defineRedesign<Mixed>({
  title: "一段产品说明，中英文讲和",
  width: 430,
  base: mixedBad,
  baseNote: "半角逗号句号、缩写单位、衬线字母，和中文挤成一团。每处都小，合起来就是「没排过版」。",
  steps: [
    { title: "标点和单位", note: "中文句子用全角的「，。」，单位能写中文就写中文：30h 变 30 小时。", say: "中文句子用全角的逗号和句号，单位能写中文就写中文：30 后面跟个字母 h，变成 30 小时。", change: (s) => void (s.text = "clean") },
    { title: "字体配对", note: "中文是黑体，西文也换成无衬线的。原来的衬线字母像从别处粘过来的。", change: (s) => void (s.face = "sans") },
    { title: "留一条缝", note: "中文和西文之间空 0.2 个字宽。看得出分开，又不像断句。", change: (s) => void (s.gap = 0.2) },
  ],
  render: (s) => <MixedCard s={s} />,
})

export const MixedRedesign = () => <Redesign def={def} show={[]} extra={{ label: "中西之间", read: (s) => (s.gap ? `${s.gap} 个字宽` : "没有空") }} />

export function MixedLab() {
  return (
    <Tuner
      title="空多少，配多大"
      hint="上面一行放大了看，下面是平时的大小。"
      width={460}
      minHeight={340}
      start={{ gap: 0, scale: 100, face: "same" as string }}
      controls={[
        { kind: "slider", key: "gap", label: "中西之间空", min: 0, max: 0.6, step: 0.05, format: (v) => `${v.toFixed(2)} 字宽` },
        { kind: "slider", key: "scale", label: "西文相对大小", min: 85, max: 125, format: (v) => `${v}%` },
        { kind: "choice", key: "face", label: "西文字体", options: [{ value: "same", label: "中文字体自带" }, { value: "sans", label: "Inter" }, { value: "serif", label: "衬线" }] },
      ]}
      columns={2}
      render={(v) => {
        const s = { ...v, text: "clean", size: 16 } as Mixed
        return (
          <>
            <BigPair s={s} />
            <MixedCard s={s} />
          </>
        )
      }}
      remark={(v) => {
        if (v.gap < 0.08) return { tone: "warn", text: "字母和汉字贴着，扫过去要停一下才分得开。" }
        if (v.gap > 0.35) return { tone: "bad", text: "空得比词和词之间还宽，一句话断成了几截。规范说最多四分之一个字宽。" }
        if (v.scale > 112) return { tone: "warn", text: "西文压过了中文，数字看着像加了粗。" }
        if (v.scale < 95) return { tone: "warn", text: "西文本来就显小，再缩就更弱了。" }
        if (v.face === "serif") return { tone: "warn", text: "一个有衬线，一个没有，看着像两份文件拼的。除非是有意的，不然配同一类。" }
        return { tone: "good", text: v.scale >= 103 ? "空得刚好，西文稍稍放大一点，和汉字一样高了。" : "空得刚好。盯着放大的那行看，西文是不是还矮一点？试试 105%。" }
      }}
    />
  )
}

export const SpaceSorter = () => (
  <Sorter
    title="这里要不要空"
    hint="按「中文和西文、数字之间空一点」的习惯判断。"
    groups={["要空", "不空"]}
    items={[
      { text: "用iPhone拍的", group: 0, why: "汉字和字母之间空一点，写成「用 iPhone 拍的」。" },
      { text: "续航30小时", group: 0, why: "汉字和数字之间也空：「续航 30 小时」。" },
      { text: "支持 Android ，也支持电脑", group: 1, why: "全角标点自己带着空，前后都不用再加：「支持 Android，也支持电脑」。" },
      { text: "涨了 15 %", group: 1, why: "中文排版里，百分号、度数习惯紧跟数字：「涨了 15%」。" },
      { text: "重 4.8g", group: 0, why: "国际单位制规定数字和单位之间有一个空格：「4.8 g」。" },
    ]}
  />
)
