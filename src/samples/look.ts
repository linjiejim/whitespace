import type { TextLook } from "./parts"

/** The calm palette the fixed versions share: two greys, one line, one accent. */
export const INK = "#1A1A1A"
export const GREY = "#666666"
export const LINE = "#E3E3E3"
export const PAPER = "#FFFFFF"
export const TINT = "#F5F5F4"
export const BLUE = "#1D4ED8"
export const RED = "#B42318"
export const GREEN = "#1A7F37"

export const title = (size = 22): TextLook => ({ size, weight: 600, color: INK, lh: 1.35 })
export const body = (size = 15): TextLook => ({ size, color: INK, lh: 1.6 })
export const meta = (size = 13): TextLook => ({ size, color: GREY, lh: 1.5 })
export const solid = (bg = INK): TextLook => ({ size: 15, weight: 500, color: "#FFFFFF", bg, border: bg, pad: [8, 18], radius: 8 })
export const outline = (): TextLook => ({ size: 15, weight: 500, color: INK, bg: "#FFFFFF", border: "#C9C9C9", pad: [8, 18], radius: 8 })
