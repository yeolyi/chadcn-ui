"use client"

import * as React from "react"

import { cn } from "../lib/utils"
import { ProgressBase, type ProgressBaseProps } from "./base"

const KEY_STEP = 6
const GRAVITY = 90 // % of the track per second squared
const MAX_TILT = 7 // degrees at 100%
const SPIN = 17 // degrees of roll per 1% travelled

export type ProgressProps = Omit<ProgressBaseProps, "fill" | "children">

// `value` is how far the bar may be pushed; the fill is how far the user has
// pushed it. Letting go, or reaching `value`, sends it back to the start.
export function Progress({
  value,
  max = 100,
  className,
  style,
  onKeyDown,
  ...props
}: ProgressProps) {
  const limit = Math.min(100, Math.max(0, ((value ?? 0) / max) * 100))

  const [position, setPosition] = React.useState(0)
  const [grabbed, setGrabbed] = React.useState(false)
  const positionRef = React.useRef(0)
  const frameRef = React.useRef(0)
  const gripRef = React.useRef<{ pointerId: number; x: number; from: number } | null>(null)

  React.useEffect(() => () => cancelAnimationFrame(frameRef.current), [])

  const moveTo = (next: number) => {
    positionRef.current = next
    setPosition(next)
  }

  const rollBack = () => {
    cancelAnimationFrame(frameRef.current)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      moveTo(0)
      return
    }
    let velocity = 0
    let last = performance.now()
    const step = (now: number) => {
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05)
      last = now
      // The slope is steeper near the top, so the pull is stronger there.
      velocity += GRAVITY * (0.35 + positionRef.current / 100) * dt
      const next = Math.max(0, positionRef.current - velocity * dt)
      moveTo(next)
      if (next > 0) frameRef.current = requestAnimationFrame(step)
    }
    frameRef.current = requestAnimationFrame(step)
  }

  const release = () => {
    if (!gripRef.current) return
    gripRef.current = null
    setGrabbed(false)
    rollBack()
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.button !== 0 || gripRef.current) return
    cancelAnimationFrame(frameRef.current)
    e.currentTarget.setPointerCapture(e.pointerId)
    gripRef.current = { pointerId: e.pointerId, x: e.clientX, from: positionRef.current }
    setGrabbed(true)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    const grip = gripRef.current
    const track = e.currentTarget.parentElement
    if (!grip || grip.pointerId !== e.pointerId || !track) return
    const travelled = ((e.clientX - grip.x) / track.offsetWidth) * 100
    const next = Math.min(limit, Math.max(0, grip.from + travelled))
    moveTo(next)
    if (travelled > 0 && next >= limit) release()
  }

  const handlePointerEnd = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (gripRef.current?.pointerId === e.pointerId) release()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    if (e.defaultPrevented || gripRef.current) return
    if (e.key !== "ArrowRight" && e.key !== "ArrowUp") return
    e.preventDefault()
    moveTo(Math.min(limit, positionRef.current + KEY_STEP))
    rollBack()
  }

  const fill = Math.min(position, limit)

  return (
    <ProgressBase
      value={value}
      max={max}
      fill={fill}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={cn(
        "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transform-none!",
        className,
      )}
      style={{ ...style, transform: `rotate(${(-fill / 100) * MAX_TILT}deg)` }}
      {...props}
    >
      <span
        aria-hidden
        data-slot="progress-limit"
        className="absolute inset-y-0 left-0 rounded-full bg-primary/20 transition-[width]"
        style={{ width: `${limit}%` }}
      />
      <span
        aria-hidden
        data-slot="progress-thumb"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className={cn(
          "absolute top-1/2 size-5 touch-none rounded-full border border-primary bg-background shadow-sm select-none after:absolute after:-inset-3 after:rounded-full",
          grabbed ? "cursor-grabbing" : "cursor-grab",
        )}
        style={{
          left: `${fill}%`,
          transform: `translate(-50%, -50%) rotate(${fill * SPIN}deg)`,
        }}
      >
        <span className="absolute top-1 left-1 size-1.5 rounded-full bg-primary/40" />
      </span>
    </ProgressBase>
  )
}
