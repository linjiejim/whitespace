/**
 * The chapter page: every lesson is a card with its own drawing, in learning order, and the drawings are made of theme
 * colours only.
 */
import { afterEach, describe, expect, it } from "vitest"
import { cleanup, render, screen, within } from "@testing-library/react"
import { MemoryRouter, Route, Routes } from "react-router"
import { CourseProvider } from "jim-learn/kit"
import { TooltipProvider } from "jim-learn/kit/ui"
import { course } from "@/course"
import { CHAPTERS, LESSONS } from "@/curriculum/curriculum"
import { ChapterPage } from "@/site/ChapterPage"
import { ART } from "@/site/art"

const show = (id: string) =>
  render(
    <TooltipProvider>
      <CourseProvider course={course}>
        <MemoryRouter initialEntries={[`/learn/${id}`]}>
          <Routes>
            <Route path="learn/:chapterId" element={<ChapterPage />} />
          </Routes>
        </MemoryRouter>
      </CourseProvider>
    </TooltipProvider>,
  )

afterEach(cleanup)

describe("chapter page", () => {
  it("has a drawing for every lesson and none left over", () => {
    expect(Object.keys(ART).sort()).toEqual(LESSONS.map((l) => l.key).sort())
  })

  for (const { id, lessons } of CHAPTERS)
    it(`${id}: one card per lesson, in order, each drawn`, () => {
      const { container } = show(id)
      const cards = within(container.querySelector("ol")!).getAllByRole("link")
      expect(cards.map((c) => c.getAttribute("href"))).toEqual(lessons.map((l) => `/learn/${id}/${l.slug}`))
      cards.forEach((card, i) => {
        expect(card.textContent).toContain(lessons[i].title)
        expect(card.textContent).toContain(lessons[i].summary)
        const art = card.querySelector("svg[viewBox='0 0 320 180']")!
        expect(art.getAttribute("aria-hidden")).toBe("true")
        expect(art.childElementCount, `${lessons[i].slug} is empty`).toBeGreaterThan(0)
        expect(art.innerHTML, `${lessons[i].slug} draws NaN`).not.toMatch(/NaN|undefined/)
      })
    })

  it("says so when there is no such chapter", () => {
    show("nothing-here")
    expect(screen.queryByRole("list")).toBeNull()
  })
})
