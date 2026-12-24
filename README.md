# Whitespace

**https://whitespace.linjiejim.com**

交互式界面设计课：把一张难看的界面一步步改好，边改边学。间距、对齐、字号、颜色、交互和设计系统，每一步都能自己动手，读数当场从画面上量出来。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.png">
  <img alt="Whitespace 首页：左右两张活动卡片，字一样，左边难看右边好看，中间一个问号" src="docs/images/home-light.png">
</picture>

名字的意思是「留白」：空出来的地方不是剩下的，是它让人看出谁和谁是一组、哪样东西要紧。

## 每节课长什么样

- **改稿动画**：同一张样张分几步变好，每步只动一样东西，写明为什么。
- **自己动手**：滑块和开关直接改样张，旁边一行字说现在还差在哪。
- **读数是量出来的**：几种字号、几条边线、几种间距、几种颜色、最低对比度，都从页面上现场测，不是手写的。
- **有声讲解**：播放改稿动画时逐句念出来，念完才走下一步；能静音，静音时按阅读时间翻页。
- **眯眼看**：把画面看模糊，检查最显眼的是不是最要紧的。
- 一节十分钟左右，两道小测；错误选项来自真实的误解。

全课 48 节：好设计在想什么、版面、交互、设计工程化，最后是六个完整的改稿案例。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/chapters-dark.png">
  <img alt="首页的目录：每章一张卡片，一张示意图加一句话，鼠标指着的那张飘出这一章的关键词" src="docs/images/chapters-light.png">
</picture>

## 运行

```bash
npm install
npm run dev        # http://localhost:5297
```

```bash
npm run build      # 类型检查 + 打包到 dist/
npm test           # 每节课的冒烟测试、设计守卫、对比度
npm run audit      # 用真浏览器检查版面（先开着 npm run dev）
npm run voice      # 给新的和改过的字幕配音（要维护者的 MiniMax 密钥）
```

课程页、实验外框和设计系统来自 [jim-learn/kit](https://github.com/linjiejim/jim-learn/blob/main/docs/kit.md)。写课规范见 [docs/AUTHORING.md](docs/AUTHORING.md)，正文里的数字和引用出自哪里见 [docs/SOURCES.md](docs/SOURCES.md)。

## 部署

推到 `main` 就上线：`.github/workflows/deploy.yml` 跑测试和构建，把 `dist/` 发到 GitHub Pages，地址 https://whitespace.linjiejim.com 。Pull request 上只跑检查，不发布。自定义域名、DNS（`CNAME whitespace → linjiejim.github.io.`）和 HTTPS 在仓库的 Pages 设置里配过一次，以后不用动。

默认是纯本地模式：学习进度存在浏览器里，不显示登录入口。仓库变量 `VITE_ACCOUNT_BASE` 有值时，构建出来的页面才有登录。

## 许可

原创源代码采用 [MIT 许可证](LICENSE)。课程正文、样张、习题、插图、截图、分享卡和标志不在 MIT 授权范围内，保留所有权利。第三方依赖沿用各自的许可。
