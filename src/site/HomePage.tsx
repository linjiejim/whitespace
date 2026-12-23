import * as React from "react"
import { BookA } from "lucide-react"
import { HomePage as CourseHome } from "jim-learn/kit"

// The demo brings the lab toolkit with it; keep it out of the first download.
const SignupRedesign = React.lazy(() => import("@/widgets/start/SignupRedesign").then((m) => ({ default: m.SignupRedesign })))

const SHORTCUTS = [{ to: "/glossary", icon: BookA, title: "术语表", text: "遇到没见过的词，来这里查一句话解释。" }]

/** The kit's home page with this course's pitch and its demo: the card everyone fixes in the first lesson. */
export function HomePage() {
  return (
    <CourseHome
      title="把难看的界面，一步步改好"
      lead="同一张样张，每次只动一样东西：先分组，再对齐，再拉开大小。每一步都写明为什么，旁边的数字是当场从画面上量出来的。改过几十张以后，你会自己看出问题在哪。"
      demo={<SignupRedesign />}
      shortcuts={SHORTCUTS}
    />
  )
}
