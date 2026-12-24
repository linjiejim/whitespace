import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { MemoryRouter } from "react-router"
import { CourseProvider } from "jim-learn/kit"
import { TooltipProvider } from "jim-learn/kit/ui"
import { App } from "@/App"
import { course } from "@/course"
import { signupSteps } from "@/samples/signup"

const open = () =>
  render(
    <TooltipProvider>
      <CourseProvider course={course}>
        <MemoryRouter initialEntries={["/"]}>
          <App />
        </MemoryRouter>
      </CourseProvider>
    </TooltipProvider>,
  )

describe("home page", () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it("asks first: no step is named until the question is pressed", () => {
    open()
    for (const { title } of signupSteps) expect(screen.queryByRole("button", { name: new RegExp(title) })).toBeNull()
    expect(screen.getAllByRole("button", { name: /还没揭开/ })).toHaveLength(6)
  })

  it("answers one step at a time and ends with both cards alike", () => {
    open()
    fireEvent.click(screen.getByRole("button", { name: "看看中间发生了什么" }))
    signupSteps.forEach(({ title }, i) => {
      expect(screen.getByRole("button", { name: `第 ${i + 1} 步，${title}` }).getAttribute("aria-current")).toBe("step")
      act(() => void vi.advanceTimersByTime(2600))
    })
    expect(screen.getByText("六步，每次只动一样")).toBeTruthy()
    // the same card: every element's words and styles, whatever order the styles were written in
    const read = (el: Element) => [el, ...el.querySelectorAll("*")].map((e) => [e.tagName, e.children.length ? "" : e.textContent, ...((e.getAttribute("style") ?? "").split(/;\s*/).filter(Boolean).sort())])
    const [left, right] = screen.getAllByRole("img", { name: /报名卡片|同一张卡片/ }).map((el) => read(el.querySelector("[data-fill]")!))
    expect(left).toEqual(right)
  })

  it("hands the keyboard from the question to the pause button", () => {
    open()
    const question = screen.getByRole("button", { name: "看看中间发生了什么" })
    question.focus()
    fireEvent.click(question)
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "暂停" }))
  })

  it("can be paused, and a named step can be gone back to", () => {
    open()
    fireEvent.click(screen.getByRole("button", { name: "看看中间发生了什么" }))
    act(() => void vi.advanceTimersByTime(2600))
    fireEvent.click(screen.getByRole("button", { name: "暂停" }))
    act(() => void vi.advanceTimersByTime(9000))
    expect(screen.getByRole("button", { name: "第 2 步，对齐" }).getAttribute("aria-current")).toBe("step")
    fireEvent.click(screen.getByRole("button", { name: "第 1 步，亲密" }))
    expect(screen.getByRole("button", { name: "第 2 步，对齐" })).toBeTruthy()
  })

  it("leads to the first lesson, and lists every chapter", () => {
    open()
    expect(screen.getByRole("link", { name: /开始第一课/ }).getAttribute("href")).toBe("/learn/start/first-fix")
    for (const c of course.curriculum.CHAPTERS) expect(screen.getAllByRole("link").some((a) => a.getAttribute("href") === `/learn/${c.id}` && a.textContent?.includes(c.title)), c.title).toBe(true)
  })
})
