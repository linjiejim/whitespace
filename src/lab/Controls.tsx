import * as React from "react"
import { LabControls as KitControls } from "jim-learn/kit/lab"
import { cn } from "jim-learn/kit/lib"

/**
 * The kit's control block, the same height docked and not. On a narrow window the kit docks it when its card is
 * taller than the screen, and a docked block is a little shorter: a card within those few px of the limit then
 * docks, fits, undocks, no longer fits, every frame (jim-learn 0.2.6, useDock). Remove once the kit is fixed.
 */
export function LabControls({ className, ...props }: React.ComponentProps<typeof KitControls>) {
  return <KitControls className={cn("gap-y-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]", className)} {...props} />
}
