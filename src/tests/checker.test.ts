import { describe, expect, it } from "vitest"
import { CLEAN, DIRTY, RULES, check } from "@/samples/checker"

const all = RULES.map((r) => r.id)

describe("the lesson's checker", () => {
  it("finds every kind of slip in the first version, and none in the fixed one", () => {
    expect(new Set(check(DIRTY, all).map((h) => h.rule))).toEqual(new Set(all))
    expect(check(CLEAN, all)).toEqual([])
  })
  it("leaves alone what is allowed", () => {
    for (const ok of ['<div className="p-[16px]">', '<p className="text-[12px]">', "const confirmed = true", '<IconButton label="分享" onClick={share}>', "<a>确定日期</a>", 'color: "#ff0" // design-allow: 品牌色']) expect(check(ok, all), ok).toEqual([])
  })
  it("a rule that is switched off says nothing", () => {
    expect(check(DIRTY, all.filter((r) => r !== "color")).some((h) => h.rule === "color")).toBe(false)
  })
})
