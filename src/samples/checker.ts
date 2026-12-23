/** A small version of the checks a design system runs on its code: each rule reads the text and points at lines. */
export type Hit = { line: number; rule: string; text: string; fix: string }
export type Rule = { id: string; label: string; find: RegExp; fix: string; why: string }

export const RULES: Rule[] = [
  { id: "color", label: "写死的颜色", find: /#[0-9a-f]{3,8}\b|\b(?:bg|text|border)-(?:red|blue|green|gray|slate|zinc|yellow|purple)-\d{2,3}\b|\b(?:bg|text|border)-(?:white|black)\b/gi, fix: "换成说用途的名字，比如 bg-primary", why: "深色模式和换主题时，它不会跟着变。" },
  { id: "small", label: "小于 12 的字", find: /text-\[(?:[0-9]|1[01])(?:\.\d+)?px\]|font-size:\s*(?:[0-9]|1[01])(?:\.\d+)?px/gi, fix: "用最小的那一档 text-caption", why: "中文笔画多，低于 12 就糊了。" },
  { id: "step", label: "不在档位里的间距", find: /\b(?:p|px|py|m|mt|mb|gap)-\[(?!(?:4|8|12|16|20|24|32|40|48)px)\d+px\]/gi, fix: "归到最近的一档", why: "同一种关系，全站该是同一个数。" },
  { id: "word", label: "说不清的按钮", find: />\s*(?:确定|提交|OK|Submit)\s*</g, fix: "写会发生什么：保存修改、删除相册", why: "只看按钮，不知道点了会怎样。" },
  { id: "native", label: "浏览器自带的弹框", find: /\b(?:window\.)?(?:alert|confirm|prompt)\s*\(/g, fix: "用系统里的确认弹框", why: "样子和按钮文字都改不了。" },
  { id: "name", label: "没有名字的图标按钮", find: /<IconButton(?![^>]*\blabel=)[^>]*>/g, fix: '加上 label="删除相册"', why: "读屏软件只会念「按钮」。" },
]

export function check(code: string, on: string[]): Hit[] {
  const hits: Hit[] = []
  code.split("\n").forEach((text, i) => {
    if (/design-allow:/.test(text)) return
    for (const r of RULES) {
      if (!on.includes(r.id)) continue
      for (const m of text.matchAll(r.find)) hits.push({ line: i + 1, rule: r.id, text: m[0].replace(/^>\s*|\s*<$/g, ""), fix: r.fix })
    }
  })
  return hits
}

export const DIRTY = `<Card className="p-[18px] bg-white">
  <h2 className="text-gray-900">旅行相册</h2>
  <p className="text-[11px]">300 张，3 月 9 日更新</p>
  <IconButton onClick={share}><Share /></IconButton>
  <Button
    className="bg-[#e5484d]"
    onClick={() => confirm("删除？") && remove()}
  >确定</Button>
</Card>`

export const CLEAN = `<Card className="p-4">
  <h2 className="text-heading">旅行相册</h2>
  <p className="text-caption">300 张，3 月 9 日更新</p>
  <IconButton label="分享相册" onClick={share}><Share /></IconButton>
  <Button
    variant="destructive"
    onClick={() => setAsking(true)}
  >删除相册</Button>
</Card>`
