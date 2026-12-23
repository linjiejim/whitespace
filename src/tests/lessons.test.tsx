/**
 * Every lesson must render, contain at least one live widget and two quizzes, end with a summary, and
 * survive having each of its controls pushed to both ends (jim-learn/kit/testing checkLesson). Run one chapter with
 *   npx vitest run src/tests/lessons.test.tsx -t "principles/"
 */
import type * as React from "react"
import { describe, expect, it } from "vitest"
import { cleanup } from "@testing-library/react"
import { checkLesson, renderLesson } from "jim-learn/kit/testing"
import { LESSONS } from "@/curriculum/curriculum"
import { course } from "@/course"

const modules = import.meta.glob<{ default: React.ComponentType }>("/src/content/*/*.mdx")

describe("lessons", () => {
  for (const { key } of LESSONS) {
    const load = modules[`/src/content/${key}.mdx`]
    it.skipIf(!load)(`${key} renders and its controls work`, async () => {
      const { default: Content } = await load()
      const { container } = renderLesson(Content, { course })
      expect(checkLesson(container, { minQuizzes: 2, lastHeading: "小结" })).toEqual([])
      cleanup()
    })
  }

  it("has no content file outside the curriculum", () => {
    const known = new Set(LESSONS.map((l) => `/src/content/${l.key}.mdx`))
    expect(Object.keys(modules).filter((p) => !known.has(p))).toEqual([])
  })
})
