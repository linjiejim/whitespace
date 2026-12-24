import { Route, Routes } from "react-router"
import { ChapterPage, GlossaryPage, LessonPage, NotFoundPage } from "jim-learn/kit"
import { HomePage } from "@/site/HomePage"
import { Shell } from "@/site/Shell"

/** The site's pages. Chinese only, so they are mounted once, at the root. */
function pages() {
  return [
    <Route key="home" index element={<HomePage />} />,
    <Route key="chapter" path="learn/:chapterId" element={<ChapterPage />} />,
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
