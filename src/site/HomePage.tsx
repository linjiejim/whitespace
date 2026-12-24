import { ArrowRight } from "lucide-react"
import { Link } from "react-router"
import { BrandMark, SidebarToggle, useCourse } from "jim-learn/kit"
import { Button } from "jim-learn/kit/ui"
import { COURSES } from "jim-learn/courses"
import { BeforeAfter } from "./BeforeAfter"

/**
 * This course's own home page, not the kit's: one question, its answer, one button, then the contents as a short
 * list. It is a wide page (Shell.tsx), so the sidebar with search, account and appearance is folded behind the
 * button at the top left.
 */
export function HomePage() {
  const course = useCourse()
  const progress = course.progress.useProgress()
  const { STAGES, LESSONS, lessonPath, chapterPath } = course.curriculum
  const next = progress.next
  const others = COURSES.filter((c) => c.id !== course.site.accountApp && c.status === "live")

  return (
    <div className="min-h-full">
      <header className="flex h-14 items-center gap-2 px-3 sm:px-5">
        <SidebarToggle />
        <span className="flex items-center gap-2 text-body font-semibold">
          <BrandMark className="size-5" />
          {course.site.name}
        </span>
        <Link to="/glossary" className="ml-auto rounded-md px-2 py-1 text-body text-muted-foreground transition-colors duration-(--duration-fast) hover:text-foreground">
          术语表
        </Link>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 sm:px-8">
        <section className="pt-8 text-center sm:pt-14">
          <h1 className="text-display font-semibold sm:text-hero">把难看的界面，一步步改好</h1>
          <p className="mt-3 text-reading text-muted-foreground">左右两张卡片，字一个没改。</p>
          <div className="mt-8 sm:mt-12">
            <BeforeAfter />
          </div>
        </section>

        <section className="mx-auto max-w-xl pb-24 pt-20 text-center sm:pb-32 sm:pt-28">
          <h2 className="text-title-lg font-semibold">这门课教的，就是中间那一段</h2>
          <p className="mt-3 text-balance text-reading text-muted-foreground">先动哪一样，为什么是它，动多少才够。每节十分钟左右，看它变好，再自己动手改。</p>
          <Button asChild variant="primary" size="lg" className="mt-8">
            <Link to={lessonPath(next.key)}>
              {progress.started ? `继续：${next.lesson.title}` : "开始第一课"}
              <ArrowRight />
            </Link>
          </Button>
          {progress.started && <p className="tabular mt-3 text-small text-muted-foreground">学完 {progress.count} / {LESSONS.length} 节</p>}
        </section>

        <section aria-labelledby="contents" className="pb-24">
          <h2 id="contents" className="text-title font-semibold">
            目录
            <span className="tabular ml-2 text-body font-normal text-muted-foreground">{LESSONS.length} 节</span>
          </h2>
          <ol className="mt-4 border-t">
            {STAGES.map((stage) => (
              <li key={stage.id} className="grid gap-x-8 gap-y-2 border-b py-5 sm:grid-cols-[16rem_1fr]">
                <h3 className="text-heading font-medium">{stage.title.split(" · ").pop()}</h3>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {stage.chapters.map((chapter) => (
                    <li key={chapter.id}>
                      <Link to={chapterPath(chapter.id)} className="text-body text-muted-foreground underline decoration-transparent underline-offset-4 transition-colors duration-(--duration-fast) hover:text-foreground hover:decoration-input">
                        {chapter.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-5xl flex-wrap gap-x-5 gap-y-2 px-4 pb-10 text-small text-muted-foreground sm:px-8">
        <span>同系列的课</span>
        {others.map((c) => (
          <a key={c.id} href={c.url} className="underline decoration-input underline-offset-4 transition-colors duration-(--duration-fast) hover:text-foreground hover:decoration-foreground">
            {c.name}，{c.subtitle}
          </a>
        ))}
      </footer>
    </div>
  )
}
