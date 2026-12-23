import { describe, expect, it } from "vitest"
import { contrastOf } from "@/lab/measure"
import { hsl, oklch, seeded, toGrey, toOklch } from "@/lab/color-math"

describe("colour conversions", () => {
  it("there and back is the same colour", () => {
    for (const c of ["#1d4ed8", "#ffcc00", "#808080", "#0a0a0a", "#ffffff", "#e11d48"]) {
      const { l, c: chroma, h } = toOklch(c)
      expect(oklch(l, chroma, h)).toBe(c)
    }
  })
  it("knows a few reference values", () => {
    expect(hsl(0, 1, 0.5)).toBe("#ff0000")
    expect(hsl(240, 1, 0.5)).toBe("#0000ff")
    expect(toOklch("#ff0000").l).toBeCloseTo(0.628, 2)
    expect(toOklch("#0000ff").l).toBeCloseTo(0.452, 2)
  })
  it("keeps lightness and hue when a chroma doesn't fit the screen", () => {
    const { l, h } = toOklch(oklch(0.7, 0.4, 150))
    expect(l).toBeCloseTo(0.7, 1)
    expect(h).toBeCloseTo(150, -1)
  })
  it("a grey stands for its colour: same contrast on white", () => {
    for (const c of ["#1d4ed8", "#ffcc00", "#e11d48"]) expect(contrastOf(toGrey(c), "#ffffff")).toBeCloseTo(contrastOf(c, "#ffffff"), 1)
  })
  it("the same seed gives the same run", () => {
    const [a, b] = [seeded(7), seeded(7)]
    expect([a(), a(), a()]).toEqual([b(), b(), b()])
  })
})
