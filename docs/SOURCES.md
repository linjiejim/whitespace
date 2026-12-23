# 事实出处

正文里的数字、引用和「某某是这么做的」，都要在这里有一条。写课和改课时先看这里；没有出处的，按经验值写（「常见」「多数」），不写成定律。

- **看过原文**：打开过链接，读到了要引用的那句话。只有这一类可以写进正文。
- **转述**：只在别人的文章或摘要里见过，正文里不直接引用。

核对日期都是 2026-12-24，除非另写。

## 设计系统

| 说法 | 用在 | 出处 | 状态 |
| --- | --- | --- | --- |
| Atlassian 间距以 8 为底，0 到 80，每档是 8 的倍数 | systems/fewer-choices | https://atlassian.design/foundations/spacing | 看过原文 |
| Fluent 用 4 做底 | systems/fewer-choices | https://fluent2.microsoft.design/layout | 看过原文 |
| Carbon 的 8 像素「迷你单元」，栏数按 2 的倍数：4、8、16 | systems/fewer-choices、grid/columns | https://carbondesignsystem.com/elements/2x-grid/overview/ | 看过原文 |
| Material 的变量分 ref、sys、comp 三层 | systems/naming-values | https://m3.material.io/foundations/design-tokens/overview | 看过原文 |
| Radix 十二级各自的用途；11、12 级按 APCA 保证 | systems/color-roles | https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale | 看过原文 |
| Radix 蓝和灰的色值 | src/samples/callout.tsx | https://unpkg.com/@radix-ui/colors@3.0.0/blue.css（MIT） | 看过原文 |
| Be consistent, not uniform | systems/consistent-not-uniform | https://www.gov.uk/guidance/government-design-principles | 看过原文 |
| 苹果把要紧的内容放在显眼位置 | systems/primary-first | https://developer.apple.com/design/human-interface-guidelines/layout | 看过原文 |
| Ant Design 的「确定性」 | systems/certainty | https://ant.design/docs/spec/values-cn | 看过原文 |
| Linear：98 个变量变 3 个，HSL 换 LCH，约六周，开关后逐步放开 | systems/linear-redesign | https://linear.app/now/how-we-redesigned-the-linear-ui | 看过原文 |
| jim-uiux 五套主题、七个形状变量、守卫查出 4.28 | tokens/five-themes | jim-uiux 1.14.0 的 `tokens.md`、`decisions.md`；取值由 `scripts/skins.mjs` 读出 | 看过原文 |
| DTCG 2025.10 是第一个稳定版 | pipeline/design-to-code | https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/ | 看过原文 |

## 排版

| 说法 | 用在 | 出处 | 状态 |
| --- | --- | --- | --- |
| 米勒-布罗克曼：先定版心和边距；8、20、32 格 | grid/margins、grid/one-grid | https://www.thetype.com/2016/06/10501/ （书评和摘录） | 看过原文（书评），书本身没有翻过 |
| 亲密、对齐、重复、对比 | principles/* | 《写给大家看的设计书》，https://book.douban.com/subject/26657933/ | 只看过目录和简介；四条原则是通行说法 |
| 西文正文 15–25 px、行长 45–90 字符、行高 120–145% | type/type-scale、type/line-length | https://practicaltypography.com/summary-of-key-rules.html | 看过原文 |
| 汉字和西文之间不多于四分之一个汉字宽；行首行尾禁则；标点挤压 | type/cjk-punctuation、type/mixed-script | https://www.w3.org/TR/clreq/ | 看过原文 |
| text-spacing-trim、text-autospace、hanging-punctuation 的支持版本 | 同上 | MDN 兼容数据 https://bcd.developer.mozilla.org/bcd/api/v0/current/css.properties.text-autospace.json 等 | 看过原文 |
| 中文一行 25–40 字、行高 1.6–1.8 | type/line-length | 没有写进规范的数，正文按「常见做法」写 | 经验值 |

## 人和无障碍

| 说法 | 用在 | 出处 | 状态 |
| --- | --- | --- | --- |
| 对比度 4.5、大字 3、不许四舍五入、停用控件不要求 | color/contrast-ratio | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html | 看过原文 |
| 2026 年一百万个首页：83.9% 低对比文字，53.1% 缺图片说明，51% 缺标签，30.6% 空按钮 | color/contrast-ratio、tasks/forms、finish/accessibility | https://webaim.org/projects/million/ | 看过原文 |
| 点击区底线 24 见方 | feel/targets | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | 看过原文 |
| 苹果 44 pt | feel/targets | https://developer.apple.com/design/human-interface-guidelines/buttons | 看过原文 |
| 谷歌 48、约 9 毫米、隔开 8 | feel/targets | https://web.dev/articles/accessible-tap-targets | 看过原文 |
| 费茨定律 | feel/targets | https://www.nngroup.com/articles/fitts-law/ ；实验用 MacKenzie 的写法 log2(D/W+1) | 看过原文 |
| 0.1 / 1 / 10 秒，1993 年，依据 1968 年的研究 | feel/response-time | https://www.nngroup.com/articles/response-times-3-important-limits/ | 看过原文 |
| 转圈晚 150–300 ms 出现、至少留 300–500 ms | feel/response-time | https://vercel.com/design/guidelines | 看过原文 |
| 五种状态 | feel/five-states | https://www.scotthurff.com/posts/why-your-user-interface-is-awkward-youre-ignoring-the-ui-stack/ | 看过原文 |
| 别用占位提示代替标签 | tasks/forms | https://www.nngroup.com/articles/form-design-placeholders/ | 看过原文 |
| 报错写发生了什么、怎么改 | tasks/forms | https://design-system.service.gov.uk/components/error-message/ | 看过原文 |
| 隐藏导航的使用率：手机 57% 对 86%，电脑 27% 对 48–50% | tasks/navigation | https://www.nngroup.com/articles/hamburger-menus/ | 看过原文 |
| 界面动画 100–500 ms，弹框 200–300，离开比进来快 | finish/motion | https://www.nngroup.com/articles/animation-duration/ | 看过原文 |

## 课程里自己定的模型

这些是为了演示做的简化，正文或提示里都写了「模拟」或「示意」：

- 「两个人各做一张」「五个人，同一个组件」「半年以后差多少」：随机数加固定种子，说明机制，不是调查数据。
- 「拇指够得到哪」：以拇指根为圆心的三个圆，半径是估的。
- 通知课的「每秒读 6 个字」：估算用的整数。
- 找下一行、找最大一笔、饼图和条形图：学习者自己测出来的成绩，样本很小，课里都提醒了。
