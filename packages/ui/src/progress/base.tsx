"use client"

import { Progress as ProgressPrimitive } from "radix-ui"
import type * as React from "react"

import { cn } from "../lib/utils"

export type ProgressBaseProps = React.ComponentProps<typeof ProgressPrimitive.Root> & {
  /** Percentage actually painted. `value` stays the one announced to assistive tech. */
  fill: number
}

// The track does not clip its children, so variants can render parts that
// extend past the bar.
export function ProgressBase({ className, children, fill, ...props }: ProgressBaseProps) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn("relative h-2 w-full rounded-full bg-primary/20", className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="absolute inset-y-0 left-0 rounded-full bg-primary"
        style={{ width: `${fill}%` }}
      />
      {children}
    </ProgressPrimitive.Root>
  )
}
