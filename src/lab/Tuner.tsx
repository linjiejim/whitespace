import * as React from "react"
import { ControlField, Lab, LabNote, LabStage, Segmented, SliderField, SwitchField } from "jim-learn/kit/lab"
import { LabControls } from "./Controls"
import { Artboard, useReading, type Guides } from "./Artboard"
import type { Reading } from "./measure"
import { Readings, type Metric } from "./Readings"
import { SquintButton } from "./Redesign"

type Values = Record<string, number | boolean | string>
type KeysOf<V, T> = { [K in keyof V]: V[K] extends T ? K : never }[keyof V] & string

export type Control<V> =
  | { kind: "slider"; key: KeysOf<V, number>; label: string; min: number; max: number; step?: number; format?: (v: number) => string }
  | { kind: "switch"; key: KeysOf<V, boolean>; label: string; hint?: string }
  | { kind: "choice"; key: KeysOf<V, string>; label: string; options: { value: string; label: string }[] }

export type Remark = { tone: "neutral" | "good" | "warn" | "bad"; text: React.ReactNode }

export const px = (v: number) => `${v} px`

/**
 * The course's usual hands-on: a sample drawn from a few values, controls for those values, numbers measured off
 * the sample, and one line saying what is still off. `remark` names one thing at a time, the worst first.
 */
export function Tuner<V extends Values>({
  title,
  hint,
  width,
  minHeight,
  start,
  controls,
  columns,
  render,
  remark,
  show = [],
  guides = "none",
  extra,
}: {
  title: string
  hint?: React.ReactNode
  width: number
  /** Room for the tallest state, so the controls don't move under the pointer. */
  minHeight?: number
  start: V
  controls: Control<V>[]
  columns?: 1 | 2 | 3
  render: (v: V) => React.ReactNode
  remark: (v: V, reading: Reading | null) => Remark
  show?: Metric[]
  guides?: Guides
  /** More readouts, after the measured ones. */
  extra?: (v: V, reading: Reading | null) => React.ReactNode
}) {
  const [v, setV] = React.useState(start)
  const [squint, setSquint] = React.useState(false)
  const { ref, setScale, reading } = useReading([v])
  const set = (key: string, value: Values[string]) => setV((old) => ({ ...old, [key]: value }))
  const note = remark(v, reading)
  return (
    <Lab title={title} hint={hint} actions={<SquintButton on={squint} onChange={setSquint} />} onReset={() => setV(start)}>
      <LabStage>
        <Artboard width={width} minHeight={minHeight} squint={squint} boardRef={ref} onScale={setScale} reading={reading} guides={guides} label={title}>
          {render(v)}
        </Artboard>
      </LabStage>
      <LabControls columns={columns ?? (controls.length > 4 ? 3 : 2)}>
        {controls.map((c) =>
          c.kind === "slider" ? (
            <SliderField key={c.key} label={c.label} value={v[c.key] as number} onChange={(n) => set(c.key, n)} min={c.min} max={c.max} step={c.step ?? 1} format={c.format ?? px} />
          ) : c.kind === "switch" ? (
            <SwitchField key={c.key} label={c.label} hint={c.hint} checked={v[c.key] as boolean} onChange={(on) => set(c.key, on)} />
          ) : (
            <ControlField key={c.key} label={c.label}>
              <Segmented size="sm" aria-label={c.label} value={v[c.key] as string} onValueChange={(s) => set(c.key, s)} options={c.options} />
            </ControlField>
          ),
        )}
      </LabControls>
      {(show.length > 0 || extra) && (
        <Readings reading={reading} show={show}>
          {extra?.(v, reading)}
        </Readings>
      )}
      <LabNote tone={note.tone}>{note.text}</LabNote>
    </Lab>
  )
}
