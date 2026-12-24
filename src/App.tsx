import * as React from "react"
import { Route, Routes } from "react-router"
import { GlossaryPage, LessonPage, NotFoundPage } from "jim-learn/kit"
import { HomePage } from "@/site/HomePage"
import { Shell } from "@/site/Shell"

/** Carries 48 drawings, which the first page doesn't need. */
const ChapterPage = React.lazy(() => import("@/site/ChapterPage").then((m) => ({ default: m.ChapterPage })))

/** The site's pages. Chinese only, so they are mounted once, at the root. */
function pages() {
  return [
    <Route key="home" index element={<HomePage />} />,
    <Route
      key="chapter"
      path="learn/:chapterId"
      element={
        <React.Suspense fallback={null}>
          <ChapterPage />
        </React.Suspense>
      }
    />,
    <Route key="lesson" path="learn/:chapterId/:lessonSlug" element={<LessonPage />} />,
    <Route key="glossary" path="glossary" element={<GlossaryPage />} />,
    <Route key="missing" path="*" element={<NotFoundPage />} />,
  ]
}

export function App() {
  return (
    <Routes>
      <Route element={<Shell />}>{pages()}</Route>
    </Routes>
  )
}
