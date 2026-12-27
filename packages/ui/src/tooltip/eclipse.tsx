"use client"

import * as React from "react"

import { cn } from "../lib/utils"
import {
  Tooltip as TooltipBase,
  TooltipContent as TooltipContentBase,
  TooltipProvider,
  TooltipTrigger,
} from "./base"

// The tooltip behaves normally for GRACE_MS, then grows over GROW_MS until the
// text spans most of the viewport and the background covers all of it.
const GRACE_MS = 1000
const GROW_MS = 6000
const TEXT_COVERAGE = 0.8
// Above √2, so even a fully rounded backdrop covers the viewport corners.
const BACKDROP_COVERAGE = 1.5

const EclipseContext = React.createContext<{ open: boolean; close: () => void }>({
  open: false,
  close: () => {},
})

function Tooltip({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ...props
}: React.ComponentProps<typeof TooltipBase>) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const open = openProp ?? uncontrolledOpen

  const handleOpenChange = React.useCallback(
    (next: boolean) => {
      setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [onOpenChange],
  )

  const context = React.useMemo(
    () => ({ open, close: () => handleOpenChange(false) }),
    [open, handleOpenChange],
  )

  return (
    <EclipseContext.Provider value={context}>
      <TooltipBase open={open} onOpenChange={handleOpenChange} {...props} />
    </EclipseContext.Provider>
  )
}

function TooltipContent({
  className,
  onPointerDown,
  ref,
  ...props
}: React.ComponentProps<typeof TooltipContentBase>) {
  const { open, close } = React.useContext(EclipseContext)
  // State rather than a ref: Radix mounts the content after `open` flips.
  const [node, setNode] = React.useState<HTMLDivElement | null>(null)

  const setRefs = React.useCallback(
    (el: HTMLDivElement | null) => {
      setNode(el)
      if (typeof ref === "function") ref(el)
      else if (ref) ref.current = el
    },
    [ref],
  )

  React.useEffect(() => {
    if (!node || !open) return
    reset(node)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let raf = 0
    const timer = window.setTimeout(() => {
      const rect = node.getBoundingClientRect()
      const start = performance.now()
      const loop = (now: number) => {
        const progress = Math.min(Math.max(now - start, 0) / GROW_MS, 1)
        grow(node, rect, progress)
        if (progress < 1) raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }, GRACE_MS)

    // Styles are left in place on close so the exit animation fades from the
    // current size; the next open resets them.
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [node, open])

  // The growth is computed against the viewport it started in.
  React.useEffect(() => {
    if (!open) return
    window.addEventListener("resize", close)
    return () => window.removeEventListener("resize", close)
  }, [open, close])

  return (
    <TooltipContentBase
      ref={setRefs}
      onPointerDown={(e) => {
        onPointerDown?.(e)
        if (!e.defaultPrevented) close()
      }}
      className={cn(
        // The background lives on ::before so it can outgrow the text.
        "relative isolate before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-inherit before:[scale:var(--eclipse-x,1)_var(--eclipse-y,1)]",
        className,
      )}
      {...props}
    />
  )
}

function reset(node: HTMLElement) {
  for (const property of ["transform-origin", "translate", "scale", "--eclipse-x", "--eclipse-y"]) {
    node.style.removeProperty(property)
  }
}

function grow(node: HTMLElement, rect: DOMRect, progress: number) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const eased = progress * progress

  // Exponential interpolation keeps the perceived growth rate even.
  const textScale = Math.max(
    1,
    Math.min((vw * TEXT_COVERAGE) / rect.width, (vh * TEXT_COVERAGE) / rect.height),
  )
  const backdropX = (vw * BACKDROP_COVERAGE) / (rect.width * textScale)
  const backdropY = (vh * BACKDROP_COVERAGE) / (rect.height * textScale)
  const dx = vw / 2 - (rect.left + rect.width / 2)
  const dy = vh / 2 - (rect.top + rect.height / 2)

  // `scale` and `translate` compose with the enter/exit keyframes, which
  // animate `transform`.
  node.style.transformOrigin = "center"
  node.style.translate = `${dx * eased}px ${dy * eased}px`
  node.style.scale = String(textScale ** eased)
  node.style.setProperty("--eclipse-x", String(backdropX ** eased))
  node.style.setProperty("--eclipse-y", String(backdropY ** eased))
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
