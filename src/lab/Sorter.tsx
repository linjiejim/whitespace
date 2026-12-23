import * as React from "react"
import { Check, X } from "lucide-react"
import { Lab, LabNote, Segmented } from "jim-learn/kit/lab"

export type SortItem = {
  text: React.ReactNode
  /** Index into `groups`. */
  group: number
  /** Shown after an answer, right or wrong. */
  why: string
}

/**
 * A judgement asked several times over: put each case in a group, hear why at once. An answer can be changed; the
 * note keeps count.
 */
export function Sorter({ title, hint, groups, items }: { title: string; hint?: React.ReactNode; groups: string[]; items: SortItem[] }) {
  const [picked, setPicked] = React.useState<Record<number, number>>({})
  const answered = Object.keys(picked).length
  const right = items.filter((it, i) => picked[i] === it.group).length
  return (
    <Lab title={title} hint={hint} onReset={() => setPicked({})}>
      <ol className="divide-y">
        {items.map((it, i) => {
          const mine = picked[i]
          const ok = mine === it.group
          return (
            <li key={i} className="flex flex-col gap-2 px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <span className="min-w-0 flex-1 basis-60 text-body">{it.text}</span>
                <Segmented
                  size="sm"
                  aria-label={`第 ${i + 1} 题`}
                  value={mine === undefined ? "" : String(mine)}
                  onValueChange={(v) => setPicked((old) => ({ ...old, [i]: Number(v) }))}
                  options={groups.map((label, g) => ({ value: String(g), label }))}
                />
              </div>
              {mine !== undefined && (
                <p aria-live="polite" className="flex items-start gap-1.5 text-small text-muted-foreground">
                  {ok ? <Check aria-label="对" className="mt-0.5 size-4 shrink-0 text-success" /> : <X aria-label="不对" className="mt-0.5 size-4 shrink-0 text-destructive" />}
                  <span className="min-w-0">
                    {!ok && <span className="font-medium text-foreground">应该是「{groups[it.group]}」。</span>}
                    {it.why}
                  </span>
                </p>
              )}
            </li>
          )
        })}
      </ol>
      <LabNote tone={answered < items.length ? "neutral" : right === items.length ? "good" : "warn"}>
        {answered < items.length ? `答了 ${answered} / ${items.length}。` : right === items.length ? "全对。" : `对了 ${right} / ${items.length}。不对的可以改了再看。`}
      </LabNote>
    </Lab>
  )
}
