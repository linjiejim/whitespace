import * as React from "react"
import { Check, X } from "lucide-react"
import { Lab, LabStage } from "jim-learn/kit/lab"
import { Artboard } from "./Artboard"
import { SquintButton } from "./Redesign"

export type Side = {
  /** One line: what this version does. */
  title: string
  /** Why it works or doesn't. */
  why: string
  children: React.ReactNode
}

/** Two versions of one thing next to each other: the weak one, the better one, and the reason under each. */
export function Compare({ title, width, bad, good }: { title: string; width: number; bad: Side; good: Side }) {
  const [squint, setSquint] = React.useState(false)
  return (
    <Lab title={title} actions={<SquintButton on={squint} onChange={setSquint} />}>
      <LabStage>
        <div className="grid gap-6 @xl:grid-cols-2">
          {[
            { ...bad, ok: false },
            { ...good, ok: true },
          ].map((side) => (
            <div key={side.title} className="flex min-w-0 flex-col gap-3">
              <Artboard width={width} squint={squint} label={side.title}>
                {side.children}
              </Artboard>
              <div className="flex items-start gap-2">
                {side.ok ? <Check aria-label="较好" className="mt-0.5 size-4 shrink-0 text-success" /> : <X aria-label="较差" className="mt-0.5 size-4 shrink-0 text-destructive" />}
                <p className="min-w-0 text-small">
                  <span className="font-medium">{side.title}</span>
                  <span className="block text-muted-foreground">{side.why}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </LabStage>
    </Lab>
  )
}
