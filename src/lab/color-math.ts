/*
 * Colour conversions the lessons compute with: OKLCH, whose lightness is meant to match the eye, and HSL, whose
 * lightness isn't. Björn Ottosson's OKLab matrices (bottosson.github.io/posts/oklab), sRGB only.
 */

type Rgb = [number, number, number]

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const toGamma = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)
const hex = (rgb: Rgb) => `#${rgb.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0")).join("")}`
const fromHex = (h: string): Rgb => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as Rgb

export type Oklch = { l: number; c: number; h: number }

function linearOf({ l, c, h }: Oklch): Rgb {
  const a = c * Math.cos((h * Math.PI) / 180)
  const b = c * Math.sin((h * Math.PI) / 180)
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S, -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S, -0.0041960863 * L - 0.7034186147 * M + 1.7076147010 * S]
}

const shows = (rgb: Rgb) => rgb.every((v) => v > -0.0005 && v < 1.0005)

/** An OKLCH colour as hex. A chroma the screen can't show is lowered until it can; lightness and hue stay. */
export function oklch(l: number, c: number, h: number): string {
  let [lo, hi] = [0, c]
  if (!shows(linearOf({ l, c, h }))) {
    for (let i = 0; i < 18; i++) {
      const mid = (lo + hi) / 2
      if (shows(linearOf({ l, c: mid, h }))) lo = mid
      else hi = mid
    }
  } else lo = c
  return hex(linearOf({ l, c: lo, h }).map((v) => toGamma(Math.max(0, v))) as Rgb)
}

export function toOklch(color: string): Oklch {
  const [r, g, b] = fromHex(color).map(toLinear)
  const L = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const M = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const S = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const l = 0.2104542553 * L + 0.793617785 * M - 0.0040720468 * S
  const A = 1.9779984951 * L - 2.428592205 * M + 0.4505937099 * S
  const B = 0.0259040371 * L + 0.7827717662 * M - 0.808675766 * S
  return { l, c: Math.hypot(A, B), h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 }
}

/** h 0–360, s and l 0–1. */
export function hsl(h: number, s: number, l: number): string {
  const a = s * Math.min(l, 1 - l)
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))
  }
  return hex([f(0), f(8), f(4)])
}

/** The grey with the same luminance: what is left of a colour in a black-and-white photo. */
export function toGrey(color: string): string {
  const [r, g, b] = fromHex(color).map(toLinear)
  const y = toGamma(0.2126 * r + 0.7152 * g + 0.0722 * b)
  return hex([y, y, y])
}

/** A repeatable source of numbers 0–1: the same seed gives the same run. */
export function seeded(seed: number) {
  let a = seed * 0x9e3779b1
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
