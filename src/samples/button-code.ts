/** One button's CSS on its way from typed-in values to names. A line starting with * is one the step touched. */
const code = (text: string): [string, boolean?][] => text.trim().split("\n").map((l) => (l.startsWith("*") ? [l.slice(1), true] : [l]))

export type ButtonCode = { code: [string, boolean?][] }

/** Values typed straight into a rule. A line that gives a name its value is where they belong, so it does not count. */
export const hardOf = (s: ButtonCode) => s.code.filter(([l]) => !l.trim().startsWith("--")).reduce((n, [l]) => n + (l.match(/#[0-9a-f]{6}|\b[1-9]\d*px/gi)?.length ?? 0), 0)

export const BUTTON: Record<"hard" | "found" | "colors" | "sizes" | "mix" | "classes", ButtonCode> = {
  hard: {
    code: code(`
.btn {
  height: 32px;
  padding: 0 13px;
  font-size: 14px;
  color: #ffffff;
  background: #1a1a1a;
  border-radius: 7px;
}
.btn:hover { background: #3a3a3a; }

.dark .btn { color: #121212; background: #e8e8e8; }
.dark .btn:hover { background: #cccccc; }`),
  },
  found: {
    code: code(`
.btn {
*  height: 32px;
*  padding: 0 13px;
*  font-size: 14px;
*  color: #ffffff;
*  background: #1a1a1a;
*  border-radius: 7px;
}
*.btn:hover { background: #3a3a3a; }

*.dark .btn { color: #121212; background: #e8e8e8; }
*.dark .btn:hover { background: #cccccc; }`),
  },
  colors: {
    code: code(`
.btn {
  height: 32px;
  padding: 0 13px;
  font-size: 14px;
*  color: var(--primary-foreground);
*  background: var(--primary);
  border-radius: 7px;
}
*.btn:hover { background: var(--primary-hover); }`),
  },
  sizes: {
    code: code(`
.btn {
*  height: var(--control-md);
*  padding: 0 var(--space-3);
*  font-size: var(--text-body);
  color: var(--primary-foreground);
  background: var(--primary);
*  border-radius: var(--radius);
}
.btn:hover { background: var(--primary-hover); }`),
  },
  mix: {
    code: code(`
:root {
  --primary: #1a1a1a;
*  --primary-hover: color-mix(in oklab,
*    var(--primary) 86%, var(--background));
}
.dark {
  --primary: #e8e8e8;
}`),
  },
  classes: {
    code: code(`
<button class="
*  h-(--control-md) px-3 text-body rounded-md
*  bg-primary text-primary-foreground
*  hover:bg-primary-hover
">
  保存
</button>`),
  },
}
