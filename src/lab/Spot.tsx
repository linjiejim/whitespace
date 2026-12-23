import * as React from "react"
import { Check } from "lucide-react"
import { Button, Lab, LabNote, LabStage } from "jim-learn/kit/lab"
import { Artboard } from "./Artboard"
import { SquintButton } from "./Redesign"

export type Fault = {
  /** Where to click: a data-spot value in the sample. */
  at: string
  /** What is wrong, shown once found. */
  title: string
  /** Why it matters and what to do instead. */
  why: string
}

/**
 * Find what is wrong with a sample by pointing at it. Every piece marked data-spot is a button, faulty or not, so
 * tabbing through gives nothing away. 「直接看答案」 is always there.
 */
export function Spot({ title, hint, width, names, faults, children }: { title: string; hint?: React.ReactNode; width: number; /** Spoken name of every data-spot in the sample. */ names: Record<string, string>; faults: Fault[]; children: React.ReactNode }) {
  const [found, setFound] = React.useState<string[]>([])
  const [miss, setMiss] = React.useState<string | null>(null)
  const [squint, setSquint] = React.useState(false)
  const board = React.useRef<HTMLDivElement>(null)

  const pick = (id: string) => {
    if (faults.some((f) => f.at === id)) {
      setMiss(null)
      setFound((old) => (old.includes(id) ? old : [...old, id]))
    } else setMiss(id)
  }

  // the sample stays plain markup: its marked pieces become buttons here
  React.useEffect(() => {
    board.current?.querySelectorAll<HTMLElement>("[data-spot]").forEach((el) => {
      const id = el.dataset.spot!
      const n = found.indexOf(id)
      el.setAttribute("role", "button")
      el.tabIndex = 0
      el.setAttribute("aria-label", `${names[id] ?? id}${n >= 0 ? "，已找到" : ""}`)
      el.style.cursor = "pointer"
      el.style.outline = n >= 0 ? "2px solid var(--cat-red)" : miss === id ? "2px dashed var(--cat-gray)" : ""
      el.style.outlineOffset = "3px"
    })
  }, [found, miss, names])

  const from = (target: EventTarget) => (target as HTMLElement).closest<HTMLElement>("[data-spot]")?.dataset.spot
  const done = found.length === faults.length
  return (
    <Lab
      title={title}
      hint={hint}
      actions={<SquintButton on={squint} onChange={setSquint} />}
      onReset={() => {
        setFound([])
        setMiss(null)
      }}
    >
      <LabStage>
        <div
          onClick={(e) => {
            const id = from(e.target)
            if (id) pick(id)
          }}
          onKeyDown={(e) => {
            const id = from(e.target)
            if (!id || (e.key !== "Enter" && e.key !== " ")) return
            e.preventDefault()
            pick(id)
          }}
        >
          <Artboard width={width} squint={squint} boardRef={board} label={title}>
            {children}
          </Artboard>
        </div>
      </LabStage>
      <LabNote tone={done ? "good" : miss ? "warn" : "neutral"}>
        {done ? `${faults.length} 处都找到了。` : miss ? `「${names[miss] ?? miss}」没有问题，再找找。已找到 ${found.length} / ${faults.length}。` : `点一下你觉得有问题的地方。已找到 ${found.length} / ${faults.length}。`}
      </LabNote>
      {found.length > 0 && (
        <ul className="flex flex-col gap-2.5 px-4 py-3">
          {faults
            .filter((f) => found.includes(f.at))
            .map((f) => (
              <li key={f.at} className="flex items-start gap-2 text-small">
                <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
                <span className="min-w-0">
                  <span className="font-medium">{f.title}</span>
                  <span className="block text-muted-foreground">{f.why}</span>
                </span>
              </li>
            ))}
        </ul>
      )}
      {!done && (
        <div className="px-4 py-2.5">
          <Button variant="ghost" size="sm" onClick={() => { setMiss(null); setFound(faults.map((f) => f.at)) }}>
            直接看答案
          </Button>
        </div>
      )}
    </Lab>
  )
}
