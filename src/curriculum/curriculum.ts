import { AlignLeft, Boxes, Brush, Grid2x2, Hand, LayoutDashboard, Lightbulb, ListChecks, Palette, Sparkles, Type, Wand2 } from "lucide-react"
import { defineCurriculum, type Stage } from "jim-learn/kit/config"

export type { Chapter, Level, LessonMeta, LessonRef, Stage } from "jim-learn/kit/config"

/*
 * The whole course in one place: stages → chapters → lessons, in learning order. A lesson's text lives in
 * src/content/<chapter id>/<lesson slug>.mdx; everything the site needs to list, link and search it lives here.
 * A lesson listed here without its .mdx yet shows as「编写中」.
 *
 * vite.config.ts and the kit's scripts load this file in plain Node.
 */

export const STAGES: Stage[] = [
  {
    id: "ideas",
    title: "第一阶段 · 好设计在想什么",
    summary: "先动手改一张难看的卡片，再看成熟的设计系统靠哪几条想法保持好看、好用、不出错。",
    chapters: [
      {
        id: "start",
        title: "开场",
        summary: "一张谁都看得出别扭的卡片，先凭感觉改，再看它一步步变好。",
        icon: Wand2,
        terms: ["眯眼看", "亲密", "对齐", "留白", "主次"],
        lessons: [
          { slug: "first-fix", title: "先改一张难看的卡片", summary: "不用任何术语，先凭感觉动手。改完再看：六步，每步只动一样东西。", level: "入门", minutes: 10, keywords: ["redesign", "改稿", "眯眼测试", "squint test", "卡片", "视觉层级"] },
        ],
      },
      {
        id: "systems",
        title: "设计系统里的七个想法",
        summary: "从六个有名的设计系统里拆出七条：各解决什么，代价是什么。",
        icon: Lightbulb,
        cover: "color-roles",
        terms: ["设计变量", "色阶", "确定性", "层级", "一致", "撤销"],
        lessons: [
          { slug: "fewer-choices", title: "少给选择", summary: "间距只留十几档，好看和一致都会变容易。为什么是 4 和 8 的倍数。", level: "入门", minutes: 10, keywords: ["spacing scale", "间距", "8px 网格", "8pt grid", "Atlassian", "Fluent", "Carbon", "档位"] },
          { slug: "naming-values", title: "给数值起名字", summary: "同一个灰色出现两百次，改的时候怎么办。变量分三层：原料、用途、组件。", level: "基础", minutes: 10, keywords: ["design token", "设计变量", "Material Design", "语义化", "ref sys comp", "别名"] },
          { slug: "color-roles", title: "一个颜色一个用途", summary: "Radix 把一种颜色分成十二级，每一级都写明用在哪：底、边框、实心、文字。", level: "基础", minutes: 10, keywords: ["Radix Colors", "色阶", "color scale", "配色", "hover", "边框"] },
          { slug: "consistent-not-uniform", title: "一致，但不强求一样", summary: "同一件事用同一种做法；不同的事硬做成一样，反而更难用。", level: "基础", minutes: 9, keywords: ["consistency", "一致性", "GOV.UK", "设计原则", "uniform"] },
          { slug: "primary-first", title: "先主后次", summary: "一屏只有一个主角。其余的缩小、变淡，或者先收起来。", level: "入门", minutes: 10, keywords: ["hierarchy", "层级", "渐进展开", "progressive disclosure", "Apple HIG", "主按钮"] },
          { slug: "certainty", title: "让人心里有数", summary: "点之前知道会发生什么，点之后知道发生了什么。Ant Design 说的「确定性」。", level: "入门", minutes: 9, keywords: ["Ant Design", "确定性", "可预期", "反馈", "撤销", "undo"] },
          { slug: "linear-redesign", title: "一次真实的改版", summary: "Linear 把每套主题的 98 个颜色变量减到 3 个，剩下的都算出来。", level: "进阶", minutes: 11, keywords: ["Linear", "LCH", "HSL", "主题", "改版", "theme generation"] },
        ],
      },
    ],
  },
  {
    id: "layout",
    title: "第二阶段 · 版面",
    summary: "全课的重头：东西放哪、隔多远、多大、什么颜色。每节都把一张样张从乱改到清楚。",
    chapters: [
      {
        id: "principles",
        title: "四个原则",
        summary: "亲密、对齐、重复、对比：排版书讲了几十年的四件事，屏幕上照样管用。",
        icon: AlignLeft,
        cover: "alignment",
        terms: ["亲密", "对齐", "重复", "对比", "边线", "分组"],
        lessons: [
          { slug: "proximity", title: "亲密：近的就是一组", summary: "不加线、不加框，只靠距离就能让人看出谁和谁是一组。", level: "入门", minutes: 10, keywords: ["proximity", "亲密性", "分组", "间距", "格式塔", "Gestalt", "Robin Williams"] },
          { slug: "alignment", title: "对齐：少几条看不见的线", summary: "每样东西都该和别的东西对上。数一数一页有几条左边线。", level: "入门", minutes: 10, keywords: ["alignment", "对齐", "左对齐", "居中", "边线", "视线"] },
          { slug: "repetition", title: "重复：同类长一个样", summary: "按钮、标题、图标各用一套做法，页面自己就成了一家人。", level: "入门", minutes: 9, keywords: ["repetition", "重复", "一致", "统一", "风格"] },
          { slug: "contrast", title: "对比：要不同就大不同", summary: "14 和 15 放一起像手滑。要拉开，就拉到一眼看得出。", level: "入门", minutes: 10, keywords: ["contrast", "对比", "字号", "字重", "视觉层级", "重点"] },
        ],
      },
      {
        id: "grid",
        title: "网格与留白",
        summary: "先定边距和格子，再往里放东西。空白不是剩下的，是设计出来的。",
        icon: Grid2x2,
        cover: "columns",
        terms: ["版心", "十二栏", "栏距", "留白", "断点", "重排"],
        lessons: [
          { slug: "margins", title: "版心和边距", summary: "四边留多少、内容占多宽。同样的内容，边距一变气质就变。", level: "基础", minutes: 10, keywords: ["margin", "边距", "版心", "留白", "white space", "padding", "Müller-Brockmann"] },
          { slug: "columns", title: "分栏与格子", summary: "十二栏是怎么来的，栏、间隔和内容怎么对上。", level: "基础", minutes: 11, keywords: ["grid", "网格", "12 栏", "columns", "gutter", "栅格"] },
          { slug: "one-grid", title: "同一个网格，多种排法", summary: "网格定死了，版面反而更自由：同样的内容排出四个样子。", level: "基础", minutes: 10, keywords: ["grid system", "网格系统", "版式", "layout", "模块"] },
          { slug: "to-mobile", title: "换到手机", summary: "不是缩小，是重排：谁先谁后，什么该收起，什么时候断开。", level: "基础", minutes: 11, keywords: ["responsive", "响应式", "断点", "breakpoint", "移动端", "container query"] },
        ],
      },
      {
        id: "type",
        title: "文字和中文排版",
        summary: "界面大半是字。字号、行长、行高、标点，中文有自己的规矩。",
        icon: Type,
        terms: ["字号阶梯", "行高", "避头尾", "标点挤压", "中西混排", "段间距"],
        lessons: [
          { slug: "type-scale", title: "字号阶梯", summary: "一页三四种字号就够。相邻两档差多少，才看得出是两档。", level: "入门", minutes: 10, keywords: ["type scale", "字号", "模数", "modular scale", "字重", "标题"] },
          { slug: "line-length", title: "行长和行高", summary: "一行太长，回头就找不到下一行。行越长，行高要越大。", level: "入门", minutes: 10, keywords: ["line length", "measure", "行长", "行高", "line-height", "可读性"] },
          { slug: "paragraphs", title: "段落与标题的距离", summary: "标题要离下面的正文近，离上面的远。只改两个数字，文章就分出了段。", level: "入门", minutes: 9, keywords: ["paragraph spacing", "段间距", "标题", "首行缩进", "小标题"] },
          { slug: "cjk-punctuation", title: "中文标点", summary: "句号不能跑到行首，连着的标点要挤一挤。浏览器现在能帮你做多少。", level: "基础", minutes: 11, keywords: ["标点", "避头尾", "禁则", "标点挤压", "clreq", "text-spacing-trim", "line-break"] },
          { slug: "mixed-script", title: "中西混排", summary: "中文里夹着英文和数字：空多少，用哪个字体，为什么英文看着小一号。", level: "基础", minutes: 10, keywords: ["中西混排", "盘古之白", "text-autospace", "font-family", "字体栈", "Inter", "苹方"] },
        ],
      },
      {
        id: "color",
        title: "颜色与层次",
        summary: "先把明暗排好，再谈颜色。大部分界面是灰色的，颜色留给要紧的事。",
        icon: Palette,
        terms: ["明暗", "对比度", "强调色", "阴影", "深色模式", "4.5 : 1"],
        lessons: [
          { slug: "lightness", title: "先看明暗", summary: "把彩色去掉还看得清主次，配色才算立住。同样「50% 亮」的黄和蓝差得远。", level: "基础", minutes: 10, keywords: ["lightness", "明度", "灰度", "OKLCH", "HSL", "LCH", "感知均匀"] },
          { slug: "contrast-ratio", title: "看得清：对比度", summary: "4.5 比 1 是怎么算出来的，哪些字必须过，哪些情况这个数会骗人。", level: "基础", minutes: 11, keywords: ["WCAG", "对比度", "contrast ratio", "4.5:1", "APCA", "可读性", "无障碍"] },
          { slug: "one-accent", title: "只用一个强调色", summary: "颜色一多就没有重点。红色留给危险，强调色留给能点的主角。", level: "入门", minutes: 10, keywords: ["accent color", "强调色", "主色", "60-30-10", "语义色", "状态色"] },
          { slug: "depth", title: "边框、阴影和深色模式", summary: "分层有三种办法：线、底色、阴影。深色模式不是把颜色反过来。", level: "基础", minutes: 11, keywords: ["elevation", "阴影", "边框", "dark mode", "深色模式", "层次"] },
        ],
      },
    ],
  },
  {
    id: "interaction",
    title: "第三阶段 · 交互",
    summary: "好看之后是好用：点得中、等得起、填得完、出了错知道怎么办。",
    chapters: [
      {
        id: "feel",
        title: "手感",
        summary: "人的手、眼睛和耐心都有上限，界面要照着它们来。",
        icon: Hand,
        terms: ["费茨定律", "点击区域", "骨架屏", "空状态", "0.1 秒"],
        lessons: [
          { slug: "targets", title: "点得中，选得快", summary: "目标越大越近越好点，选项越多越难挑。亲手测一测自己的速度。", level: "基础", minutes: 11, keywords: ["Fitts's law", "费茨定律", "Hick's law", "希克定律", "点击区域", "44px", "触控"] },
          { slug: "response-time", title: "等多久算久", summary: "0.1 秒、1 秒、10 秒：同一个操作，配上不同的反馈，感觉完全不同。", level: "基础", minutes: 10, keywords: ["response time", "响应时间", "加载", "骨架屏", "skeleton", "spinner", "Nielsen", "乐观更新"] },
          { slug: "five-states", title: "一个界面有五种样子", summary: "空的、加载中、出错、只有一条、挤满了。设计稿常常只画了一种。", level: "基础", minutes: 11, keywords: ["empty state", "空状态", "加载", "错误", "边界情况", "UI states"] },
        ],
      },
      {
        id: "tasks",
        title: "把事办完",
        summary: "填表、找地方、处理弹出来的东西：人来这里是办事的，不是看界面的。",
        icon: ListChecks,
        cover: "navigation",
        terms: ["报错", "面包屑", "抽屉", "就地编辑", "标签", "弹框"],
        lessons: [
          { slug: "forms", title: "表单", summary: "标签放哪、什么时候报错、错了怎么说。同一张表，填完的时间能差一截。", level: "基础", minutes: 11, keywords: ["form", "表单", "校验", "validation", "标签", "placeholder", "错误提示"] },
          { slug: "navigation", title: "导航", summary: "我在哪，还能去哪，怎么回来。菜单藏起来和摆出来各要付什么代价。", level: "基础", minutes: 10, keywords: ["navigation", "导航", "菜单", "面包屑", "汉堡菜单", "标签栏", "信息架构"] },
          { slug: "overlays", title: "弹框、抽屉和菜单", summary: "打断一个人要有理由。什么时候该弹，什么时候该留在原地。", level: "基础", minutes: 10, keywords: ["modal", "dialog", "弹框", "抽屉", "drawer", "toast", "确认", "撤销"] },
        ],
      },
      {
        id: "finish",
        title: "细节",
        summary: "动得有道理，说得明白，换一个人、换一种用法也能用。",
        icon: Sparkles,
        terms: ["缓动", "焦点", "读屏", "按钮文案", "键盘"],
        lessons: [
          { slug: "motion", title: "动效", summary: "动是为了说明东西从哪来、到哪去。多长、什么曲线，差一百毫秒就能感觉到。", level: "基础", minutes: 10, keywords: ["animation", "动效", "easing", "缓动", "duration", "prefers-reduced-motion"] },
          { slug: "writing", title: "界面上的字", summary: "按钮写要做的事，报错写怎么办。改几个字，比改版面更管用。", level: "入门", minutes: 10, keywords: ["UX writing", "文案", "按钮文案", "错误提示", "microcopy"] },
          { slug: "accessibility", title: "换个人也能用", summary: "只用键盘、放大两倍、听着用：把鼠标拿走，看看你的界面还剩下什么。", level: "基础", minutes: 11, keywords: ["accessibility", "a11y", "无障碍", "键盘", "焦点", "focus", "读屏", "WCAG"] },
        ],
      },
    ],
  },
  {
    id: "engineering",
    title: "第四阶段 · 设计工程化",
    summary: "把前面学的变成代码里守得住的规矩。拿一个真实在用的设计系统 jim-uiux 当例子。",
    chapters: [
      {
        id: "tokens",
        title: "变量和组件",
        summary: "数值写成变量，组件只认名字：换一套主题不改一行组件代码。",
        icon: Boxes,
        cover: "five-themes",
        terms: ["语义变量", "主题", "变体", "组件接口", "写死的值"],
        lessons: [
          { slug: "values-to-variables", title: "把写死的值变成变量", summary: "从一个写满色号的按钮开始，一步步换成有名字的变量。", level: "基础", minutes: 11, keywords: ["CSS variables", "design token", "变量", "重构", "Tailwind", "jim-uiux"] },
          { slug: "five-themes", title: "一套底座，五种长相", summary: "纸刊、控制台、软糖、粗描边、高可读：同一套组件换五套主题，哪些能变，哪些不许变。", level: "基础", minutes: 11, keywords: ["theme", "主题", "换肤", "形状变量", "jim-uiux", "底线"] },
          { slug: "component-api", title: "组件给别人用", summary: "该开放哪些选项，哪些不给。选项越多，做错的办法越多。", level: "进阶", minutes: 10, keywords: ["component API", "props", "组件接口", "约束", "可组合"] },
          { slug: "variants", title: "状态与变体", summary: "一个按钮有几种样子：类型乘大小乘状态，数出来会吓一跳。", level: "进阶", minutes: 10, keywords: ["variants", "变体", "状态", "hover", "disabled", "cva", "矩阵"] },
        ],
      },
      {
        id: "pipeline",
        title: "让规矩守得住",
        summary: "写在文档里的规范会被忘掉，写进检查里的不会。",
        icon: Brush,
        cover: "automated-checks",
        terms: ["视觉回归", "版本号", "对账", "检查清单", "上游"],
        lessons: [
          { slug: "design-to-code", title: "从设计稿到代码", summary: "同一个东西在设计稿和代码里叫两个名字，就会越走越远。", level: "进阶", minutes: 10, keywords: ["design handoff", "设计稿", "Figma", "DTCG", "token 同步", "交付"] },
          { slug: "automated-checks", title: "让机器替你盯", summary: "写死的颜色、不够的对比度、过小的字：能写成测试的，就别靠人记。", level: "进阶", minutes: 11, keywords: ["lint", "自动检查", "视觉回归", "axe", "CI", "对比度检查"] },
          { slug: "upgrading", title: "改了上游，下游怎么办", summary: "十个项目用着同一套组件。怎么升级不出事，下游的好做法怎么收回来。", level: "进阶", minutes: 10, keywords: ["versioning", "升级", "changelog", "破坏性改动", "下游", "semver"] },
          { slug: "review-ai-ui", title: "审一份 AI 做的界面", summary: "看着像样，毛病都在固定的几个地方。拿一张清单逐条查。", level: "进阶", minutes: 12, keywords: ["AI", "生成界面", "设计评审", "检查清单", "review"] },
        ],
      },
    ],
  },
  {
    id: "practice",
    title: "改稿案例",
    summary: "六张常见的界面，从头改到尾，每一步都写明改了什么、为什么。",
    chapters: [
      {
        id: "cases",
        title: "六次改稿",
        summary: "文章、表单、列表、商品、手机详情、看板：把前面的办法用在一整页上。",
        icon: LayoutDashboard,
        cover: "product",
        terms: ["文章页", "设置", "后台列表", "商品页", "手机详情", "看板"],
        lessons: [
          { slug: "article", title: "文章页", summary: "让人读得下去：行长、行高、标题的距离，还有该不该放侧栏。", level: "基础", minutes: 13, keywords: ["article", "文章页", "阅读", "排版", "博客"] },
          { slug: "settings", title: "设置表单", summary: "三十个选项堆在一起，怎么分组、怎么说话、怎么保存。", level: "基础", minutes: 13, keywords: ["settings", "设置", "表单", "分组", "开关"] },
          { slug: "admin-list", title: "后台列表", summary: "每天要看几百行的人，需要的是扫得快，不是好看。", level: "基础", minutes: 13, keywords: ["table", "后台", "列表", "表格", "数字对齐", "密度"] },
          { slug: "product", title: "商品页", summary: "图、价格、规格、按钮抢成一团，先决定谁是主角。", level: "基础", minutes: 13, keywords: ["product page", "商品页", "电商", "价格", "购买按钮"] },
          { slug: "mobile-detail", title: "手机详情页", summary: "一只手、一块小屏：主按钮放哪，什么该收起。", level: "基础", minutes: 13, keywords: ["mobile", "手机", "详情页", "拇指区", "底部栏"] },
          { slug: "dashboard", title: "数据看板", summary: "十二张图等于没有图。先问看的人要做什么决定。", level: "进阶", minutes: 14, keywords: ["dashboard", "看板", "图表", "指标", "数据可视化"] },
        ],
      },
    ],
  },
]

export const curriculum = defineCurriculum(STAGES)

export const { CHAPTERS, LESSONS, findLesson, findChapter, lessonPath, chapterPath } = curriculum
