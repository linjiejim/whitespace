import type { SiteConfig } from "jim-learn/kit/config"

/*
 * Everything that names this course. jim-learn/kit (the shell, pages, account, build and scripts) reads its
 * brand, addresses and storage keys from here.
 *
 * vite.config.ts and the kit's Node scripts load it directly, so it imports nothing but a type.
 */
export const SITE = {
  name: "Whitespace",
  /** Where the built site will live. No trailing slash. */
  origin: "https://whitespace.linjiejim.com",
  title: "Whitespace · 交互式界面设计课",
  description: "Whitespace：把一张难看的界面一步步改好，边改边学界面设计。间距、对齐、字号、颜色、交互和设计系统，每一步都能自己动手，读数当场量给你看。",
  /** 1200 × 630, made by `node scripts/og-home.mjs` */
  image: "/og.png",
  /** Prefix for localStorage / sessionStorage keys ("whitespace:done"), so courses on one origin never mix. */
  storageKey: "whitespace",
  /** This site's id in the shared account service (jim-learn's courses.ts). */
  accountApp: "whitespace",
  repo: "https://github.com/linjiejim/whitespace",
  author: { name: "Jim Lin", url: "https://jimlin.me" },
  /**
   * The brand mark's stroke, drawn on a filled 24 × 24 rounded square (the kit's BrandMark, public/favicon.svg,
   * share cards): a title and a short line, and the empty space between them that makes them two things.
   */
  mark: "M6 6.5H18M6 17.5H13",
  /** `npm run dev`. Every course in the series gets its own port. */
  devPort: 5297,
  /** Chinese only. */
  published: { en: false },
} satisfies SiteConfig
