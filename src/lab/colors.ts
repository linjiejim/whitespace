import { catVar } from "jim-learn/kit/lib"

/*
 * Colours carry meaning across the whole course: a measurement drawn over a sample keeps its colour in every
 * lesson. They come from the theme's categorical pairs, never hex, so they hold up in dark mode. Colour is never
 * the only signal: every guide also carries its number.
 *
 * The shape of this file (a `trace` map + SERIES_COLORS + DEFAULT_SIGNAL) is shared with the other courses in the
 * series; the meanings are this course's own. src/course.ts hands SERIES_COLORS and DEFAULT_SIGNAL to the kit.
 */
export const trace = {
  /** Left edges: the vertical lines a page's text starts on. */
  edge: catVar("pink"),
  /** Distances: gaps between blocks, padding, margins. */
  gap: catVar("blue"),
  /** Type: sizes, line height, measure. */
  type: catVar("purple"),
  /** Contrast ratios and lightness. */
  contrast: catVar("orange"),
  /** Time: response, durations. */
  time: catVar("teal"),
  good: catVar("green"),
  bad: catVar("red"),
  /** Thresholds and reference lines. */
  ref: "var(--faint-foreground)",
} as const

/** Series colours in the order plots hand them out when a series names none. */
export const SERIES_COLORS = [trace.gap, trace.edge, trace.type, trace.contrast, trace.time, trace.good, trace.bad]

/** The colour <Timing> draws a signal in when it names none. Every course's colors.ts exports one. */
export const DEFAULT_SIGNAL = trace.time
