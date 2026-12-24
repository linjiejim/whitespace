import { HomePage as CourseHome } from "jim-learn/kit"
import { BeforeAfter } from "./BeforeAfter"

/** The series' home page with this course's words and its opening: one card before and after, and a question between. */
export function HomePage() {
  return (
    <CourseHome
      title="把难看的界面，一步步改好"
      lead="左右两张卡片，字一个没改。"
      demo={<BeforeAfter />}
      point={{ title: "这门课教的，就是中间那一段", text: "先动哪一样，为什么是它，动多少才够。每节十分钟左右，看它变好，再自己动手改。" }}
    />
  )
}
