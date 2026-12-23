/** The same five rules in five shapes. A line starting with * is one the step touched. */
const code = (text: string): [string, boolean?][] => text.trim().split("\n").map((l) => (l.startsWith("*") ? [l.slice(1), true] : [l]))

export const NAMING = {
  hard: code(`
.name   { color: #1A1A1A }
.note   { color: #666666 }
.ship   { color: #676767 }
.buy    { background: #1D4ED8 }
.size   { color: #1D4FD8 }`),
  merged: code(`
.name   { color: #1A1A1A }
.note   { color: #666666 }
*.ship   { color: #666666 }
.buy    { background: #1D4ED8 }
*.size   { color: #1D4ED8 }`),
  named: code(`
*--gray-900: #1A1A1A
*--gray-600: #666666
*--blue-600: #1D4ED8

.name   { color: var(--gray-900) }
.note   { color: var(--gray-600) }
.ship   { color: var(--gray-600) }
.buy    { background: var(--blue-600) }
.size   { color: var(--blue-600) }`),
  roles: code(`
--gray-900: #1A1A1A
--gray-600: #666666
--blue-600: #1D4ED8

*--text:       var(--gray-900)
*--text-muted: var(--gray-600)
*--accent:     var(--blue-600)

.name   { color: var(--text) }
.note   { color: var(--text-muted) }
.ship   { color: var(--text-muted) }
.buy    { background: var(--accent) }
.size   { color: var(--accent) }`),
  dark: code(`
--gray-50:  #EDEDED
--gray-400: #A3A6AD
--blue-300: #8AB4FF

*--text:       var(--gray-50)
*--text-muted: var(--gray-400)
*--accent:     var(--blue-300)

.name   { color: var(--text) }
.note   { color: var(--text-muted) }
.ship   { color: var(--text-muted) }
.buy    { background: var(--accent) }
.size   { color: var(--accent) }`),
}
