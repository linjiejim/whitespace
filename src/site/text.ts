import type { Locale, TextOverrides } from "jim-learn/kit/config"

/*
 * Where this course's words differ from the kit's: search, the glossary's example, and the page descriptions the
 * build writes. Chinese only. The build reads it in Node too (src/site/seo.ts), so it imports nothing but types.
 */
export const TEXT: Partial<Record<Locale, TextOverrides>> = {
  zh: {
    search: { placeholder: "搜索课程和术语" },
    glossary: { placeholder: "例如：行高、对比度、token" },
    seo: {
      chapterDescription: (summary, n) => `${summary}共 ${n} 节课，每节都有一张能一步步改好的样张。`,
      lessonDescription: (summary, chapter, level, minutes) => `${summary}「${chapter}」一章，${level}，约 ${minutes} 分钟，边改边学的交互课。`,
    },
  },
}
