import type * as React from "react"
import { ENGINEERING } from "./engineering"
import { IDEAS } from "./ideas"
import { INTERACTION } from "./interaction"
import { LAYOUT } from "./layout"
import { PRACTICE } from "./practice"

/** One drawing per lesson, by its key; src/tests/chapter.test.tsx checks that none is missing. How to draw one: parts.tsx. */
export const ART: Record<string, React.ReactNode> = { ...IDEAS, ...LAYOUT, ...INTERACTION, ...ENGINEERING, ...PRACTICE }
