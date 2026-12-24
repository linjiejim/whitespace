import { Check } from "lucide-react"
import { Link, useParams } from "react-router"
import { NotFoundPage, useCourse, useKitText } from "jim-learn/kit"
import { LEVEL_TONE } from "jim-learn/kit/config"
import { cn } from "jim-learn/kit/lib"
import { Badge, Page, PageHeader } from "jim-learn/kit/ui"
import { ART } from "./art"

/**
 * One chapter: its lessons in order, a card to a row, the drawing of the lesson's idea on the left and what it teaches
 * on the right. Where there is no room for both, the drawing goes on top. This course's own page, in place of the
 * kit's list.
 */
export function ChapterPage() {
  const { chapterId } = useParams()
  const course = useCourse()
  const progress = course.progress.useProgress()
  const t = useKitText()
  const { findChapter, lessonPath } = course.curriculum
  const found = findChapter(chapterId)
  if (!found) return <NotFoundPage />
  const { chapter, stage } = found
  const { lessons } = chapter
  return (
    <Page width="narrow">
      <div className="mb-1 text-small text-muted-foreground">{stage.title}</div>
      <PageHeader title={chapter.title} info={chapter.summary} actions={<span className="tabular text-small text-muted-foreground">{t.chapter.progress(progress.chapterCount(chapter), lessons.length)}</span>} />
      <div className="@container">
        <ol className="grid gap-4">
          {lessons.map((lesson, i) => {
            const key = `${chapter.id}/${lesson.slug}`
            return (
              <li key={key}>
                <Link
                  to={lessonPath(key)}
                  onPointerEnter={() => course.preloadLesson(key)}
                  onFocus={() => course.preloadLesson(key)}
                  className="grid overflow-hidden rounded-lg border bg-card transition-colors duration-(--duration-fast) hover:bg-accent @md:grid-cols-2"
                >
                  <span className="grid items-center border-b bg-sunken @md:border-r @md:border-b-0">
                    <svg viewBox="0 0 320 180" aria-hidden className="block w-full">
                      {ART[key]}
                    </svg>
                  </span>
                  <span className="flex flex-col justify-center p-4 @md:p-5">
                    <span className="flex items-start gap-2">
                      <span
                        className={cn(
                          "tabular mt-px grid size-5 shrink-0 place-items-center rounded-full text-caption font-medium [&_svg]:size-3",
                          progress.isDone(key) ? "bg-success-subtle text-success" : "bg-muted text-muted-foreground",
                        )}
                      >
                        {progress.isDone(key) ? <Check aria-label={t.lesson.done} /> : i + 1}
                      </span>
                      <span className="min-w-0 flex-1 text-body font-medium">{lesson.title}</span>
                    </span>
                    <span className="mt-1.5 text-small text-muted-foreground">{lesson.summary}</span>
                    <span className="flex items-center gap-2 pt-3 text-caption text-faint-foreground">
                      <Badge tone={LEVEL_TONE[lesson.level]}>{lesson.level}</Badge>
                      <span className="tabular">{t.chapter.minutes(lesson.minutes)}</span>
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </div>
    </Page>
  )
}
