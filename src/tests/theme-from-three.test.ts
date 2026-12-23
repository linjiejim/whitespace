import { describe, expect, it } from "vitest"
import { contrastOf } from "@/lab/measure"
import { makeTheme } from "@/samples/themed"

// The lesson says: turn base and accent however you like, the text stays readable once contrast is up.
describe("theme from three inputs", () => {
  it("keeps every text colour over 4.5 : 1 from contrast 70 up, whatever the hue", () => {
    const low: string[] = []
    for (const dark of [false, true])
      for (const hue of [0, 60, 120, 180, 240, 300])
        for (const tint of [0, 50, 100])
          for (const contrast of [70, 100]) {
            const t = makeTheme({ hue, tint, accent: (hue + 90) % 360, contrast, dark })
            for (const [fg, bg] of [["ink", "panel"], ["ink", "selected"], ["muted", "panel"], ["muted", "side"], ["muted", "selected"], ["faint", "panel"], ["faint", "selected"], ["onAccent", "accent"], ["ink", "accentSoft"]] as const) {
              const r = contrastOf(t[fg], t[bg])
              if (r < 4.5) low.push(`${dark ? "dark" : "light"} hue ${hue} tint ${tint} contrast ${contrast}: ${fg} on ${bg} ${r.toFixed(2)}`)
            }
          }
    expect(low).toEqual([])
  })
})
