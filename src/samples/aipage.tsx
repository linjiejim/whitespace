import { Stack, T, type TextLook } from "./parts"
import { GREY, INK, LINE, PAPER, TINT, body, meta, outline, solid, title } from "./look"

/** A landing page as a model tends to draw it: plausible at a glance, wrong in the usual places. */
export type AiPage = { hero: "gradient" | "plain"; emoji: boolean; cards: "same" | "real"; numbers: boolean; words: "big" | "real"; ctas: number; contrast: boolean; center: boolean }

export const aiBad: AiPage = { hero: "gradient", emoji: true, cards: "same", numbers: true, words: "big", ctas: 3, contrast: false, center: true }

export const AI_NAMES: Record<string, string> = {
  hero: "顶部的渐变背景", badge: "「全新升级」小标签", h1: "大标题", sub: "标题下面的说明", cta: "三个按钮", stats: "三个大数字", cards: "三张功能卡片", icon: "卡片上的表情图标", small: "卡片里的说明文字", foot: "底部的一行字", nav: "顶上的导航",
}

const spot = (id: string, on: boolean) => (on ? { "data-spot": id } : {})

export function AiLanding({ s, spots = false }: { s: AiPage; spots?: boolean }) {
  const grad = s.hero === "gradient"
  const onHero = grad ? "#FFFFFF" : INK
  const subInk = s.contrast ? (grad ? "#FFFFFF" : GREY) : grad ? "rgba(255,255,255,.62)" : "#B3B3BC"
  const align = s.center ? "center" : "left"
  const btn = (label: string, look: TextLook) => <T key={label} s={{ ...look, size: 14 }} style={{ whiteSpace: "nowrap" }}>{label}</T>
  const CARDS = s.words === "big" ? [["🚀", "极速体验", "赋能团队高效协作，释放无限可能"], ["🎯", "智能精准", "AI 驱动，全方位满足您的需求"], ["🔒", "安全可靠", "企业级保障，让您安心无忧"]] : [["", "一个家庭一张单", "谁加的、谁买了，每个人手机上都看得到。"], ["", "按货架排好", "蔬菜在一起，冷冻在一起，不用来回走。"], ["", "上次买过的在前面", "打两个字就补全，连牌子一起。"]]
  return (
    <div style={{ background: PAPER, border: `1px solid ${LINE}`, borderRadius: 12, overflow: "hidden" }}>
      <div {...spot("nav", spots)} style={{ display: "flex", justifyContent: "space-between", padding: "12px 24px", borderBottom: `1px solid ${LINE}` }}>
        <T s={{ size: 15, weight: 600, color: INK }}>菜单本</T>
        <T s={meta(13)}>价格　帮助　登录</T>
      </div>
      <div data-k="hero" {...spot("hero", spots)} style={{
        // the flat colour is what contrast is measured against: the middle of the gradient, where the words are
        backgroundColor: grad ? "#B14FE0" : TINT, backgroundImage: grad ? "linear-gradient(120deg, #6D5BF0, #B14FE0 55%, #F0679E)" : undefined, padding: grad ? "34px 24px" : "30px 24px", textAlign: align }}>
        <Stack gaps={[10, 8, 16, 18]} align={s.center ? "center" : "flex-start"}>
          {s.words === "big" && <span {...spot("badge", spots)}><T k="badge" s={{ size: 12, color: "#FFFFFF", bg: "rgba(255,255,255,.22)", pad: [2, 10], radius: 10 }}>✨ 全新升级</T></span>}
          <span {...spot("h1", spots)}><T k="h1" s={{ size: 28, weight: 700, color: onHero, lh: 1.3 }}>{s.words === "big" ? "重新定义您的购物体验" : "全家共用的买菜单"}</T></span>
          <span {...spot("sub", spots)}><T k="sub" s={{ size: 15, color: subInk, lh: 1.6 }} style={{ maxWidth: 420 }}>{s.words === "big" ? "一站式智能解决方案，助力每一个家庭轻松开启美好生活的全新篇章" : "你在家加一样，他在超市就看到了。不用再拍冰箱的照片。"}</T></span>
          <div {...spot("cta", spots)} data-k="cta" style={{ display: "flex", gap: 8 }}>
            {[
              ["立即开始", s.ctas === 3 ? { ...solid("#FFFFFF"), color: "#5B3FD6", border: "#FFFFFF" } : solid()],
              ["了解更多", s.ctas === 3 ? { ...solid("rgba(255,255,255,.28)"), border: "transparent" } : outline()],
              ["免费试用", s.ctas === 3 ? { ...solid("#FFFFFF"), color: "#5B3FD6", border: "#FFFFFF" } : outline()],
            ].slice(0, s.ctas).map(([label, look], i) => btn(s.words === "real" && i === 0 ? "建一张单子" : (label as string), look as TextLook))}
          </div>
        </Stack>
      </div>
      {s.numbers && (
        <div {...spot("stats", spots)} data-k="stats" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", padding: "18px 24px 0", textAlign: "center" }}>
          {[["10,000+", "满意用户"], ["99.9%", "好评率"], ["24/7", "全天候支持"]].map(([n, w]) => (
            <div key={n}><T s={{ size: 22, weight: 700, color: "#6D5BF0" }}>{n}</T><T s={meta(12)}>{w}</T></div>
          ))}
        </div>
      )}
      <div {...spot("cards", spots)} data-k="cards" style={{ display: "grid", gridTemplateColumns: s.cards === "same" ? "1fr 1fr 1fr" : "1.6fr 1fr", gap: 12, padding: 24 }}>
        {CARDS.map(([e, n, d], i) => {
          const wide = s.cards === "real" && i === 0
          return (
            <div key={n} data-k={`c${i}`} style={{ gridRow: wide ? "span 2" : undefined, border: `1px solid ${LINE}`, borderRadius: s.cards === "same" ? 16 : 10, padding: 16, textAlign: s.cards === "same" ? "center" : "left", boxShadow: s.cards === "same" ? "0 8px 20px rgba(109,91,240,.14)" : "none" }}>
              {s.emoji && <div {...(i === 0 ? spot("icon", spots) : {})} style={{ fontSize: 24, lineHeight: 1.3, display: "inline-block" }}>{e || "🛒"}</div>}
              {wide && (
                <div style={{ background: TINT, borderRadius: 8, padding: "10px 12px", marginBottom: 12 }}>
                  {[["✓", "鸡蛋一板", "妈妈买了"], ["○", "生抽", "小满加的"], ["○", "垃圾袋，大号", "我加的"]].map(([m, a, b]) => (
                    <div key={a} style={{ display: "flex", gap: 8, padding: "3px 0" }}><T s={{ size: 14, color: INK }} style={{ width: 16 }}>{m}</T><T s={{ size: 14, color: INK }} style={{ flex: 1 }}>{a}</T><T s={meta(12)}>{b}</T></div>
                  ))}
                </div>
              )}
              <T s={title(15)}>{n}</T>
              <span {...(i === 1 ? spot("small", spots) : {})} style={{ display: "block", marginTop: 4 }}><T s={{ ...body(13), color: s.contrast ? GREY : "#B3B3BC" }}>{d}</T></span>
            </div>
          )
        })}
      </div>
      <div {...spot("foot", spots)} style={{ borderTop: `1px solid ${LINE}`, padding: "10px 24px" }}><T s={meta(12)}>菜单本，2026</T></div>
    </div>
  )
}
