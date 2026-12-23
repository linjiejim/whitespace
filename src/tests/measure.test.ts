/** The colour maths under every contrast number in the course, checked against values WCAG tools agree on. */
import { describe, expect, it } from "vitest"
import { contrastOf, distinct, over, parseColor } from "@/lab/measure"
import { floor1 } from "@/lab/Readings"

describe("colour", () => {
  it("reads hex and what getComputedStyle writes", () => {
    expect(parseColor("#fff")).toEqual({ r: 255, g: 255, b: 255, a: 1 })
    expect(parseColor("rgb(1, 2, 3)")).toEqual({ r: 1, g: 2, b: 3, a: 1 })
    expect(parseColor("rgb(1 2 3 / 50%)")).toEqual({ r: 1, g: 2, b: 3, a: 0.5 })
    expect(parseColor("tomato")).toBeNull()
  })

  it("measures contrast the way WCAG does", () => {
    expect(contrastOf("#000000", "#FFFFFF")).toBeCloseTo(21, 5)
    expect(contrastOf("#767676", "#FFFFFF")).toBeCloseTo(4.54, 2)
    expect(contrastOf("#777777", "#FFFFFF")).toBeCloseTo(4.48, 2)
    expect(contrastOf("#FFFFFF", "#767676")).toBeCloseTo(4.54, 2)
  })

  it("flattens translucent colours before measuring", () => {
    expect(over({ r: 0, g: 0, b: 0, a: 0.5 }, { r: 255, g: 255, b: 255, a: 1 })).toEqual({ r: 127.5, g: 127.5, b: 127.5, a: 1 })
  })

  it("never rounds a miss up to a pass", () => {
    expect(floor1(4.48)).toBe("4.4")
    expect(floor1(4.5)).toBe("4.5")
  })
})

describe("counting", () => {
  it("counts values the eye can't tell apart once", () => {
    expect(distinct([24, 8, 24.6, 8, 23.9])).toEqual([8, 23.9])
    expect(distinct([])).toEqual([])
  })
})
