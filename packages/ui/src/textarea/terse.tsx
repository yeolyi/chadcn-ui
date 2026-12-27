"use client"

import * as React from "react"

import { cn } from "../lib/utils"
import { TextareaBase, type TextareaBaseProps } from "./base"

// Length at which the field reaches its smallest size when maxLength is unset.
const DEFAULT_BUDGET = 100
const MIN_WIDTH = 80
// One line of text plus vertical padding and border.
const MIN_HEIGHT = 40

function keepCaretVisible(el: HTMLTextAreaElement) {
  if (el.selectionEnd === el.value.length) el.scrollTop = el.scrollHeight
}

export function Textarea({
  className,
  maxLength,
  onInput,
  onTransitionEnd,
  ref,
  value,
  ...props
}: TextareaBaseProps) {
  const internalRef = React.useRef<HTMLTextAreaElement>(null)

  const setRefs = React.useCallback(
    (node: HTMLTextAreaElement | null) => {
      internalRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current = node
    },
    [ref],
  )

  const fit = React.useCallback(() => {
    const el = internalRef.current
    if (!el) return
    const budget = maxLength && maxLength > 0 ? maxLength : DEFAULT_BUDGET
    const progress = Math.min(Array.from(el.value).length / budget, 1)

    // Measure the size the consumer's own styles give the field, with ours
    // lifted, then go back to the current size so the change can animate.
    const from = el.getBoundingClientRect()
    el.style.transition = "none"
    el.style.minWidth = el.style.minHeight = ""
    el.style.maxWidth = el.style.maxHeight = ""
    const width = el.offsetWidth
    const height = el.offsetHeight
    if (progress === 0 && from.width === width && from.height === height) {
      el.style.transition = ""
      return
    }

    el.style.minWidth = "0"
    el.style.maxWidth = `${from.width}px`
    el.style.minHeight = el.style.maxHeight = `${from.height}px`
    void el.offsetWidth
    el.style.transition = ""
    el.style.maxWidth = `${width - Math.max(width - MIN_WIDTH, 0) * progress}px`
    el.style.minHeight =
      el.style.maxHeight = `${height - Math.max(height - MIN_HEIGHT, 0) * progress}px`
    keepCaretVisible(el)
  }, [maxLength])

  // `value` re-fits controlled fields whose text changes without an input event.
  // biome-ignore lint/correctness/useExhaustiveDependencies: value is the trigger
  React.useEffect(() => {
    fit()
  }, [fit, value])

  React.useEffect(() => {
    // The reset event fires before the browser restores the default value.
    const handleReset = (e: Event) => {
      if (e.target === internalRef.current?.form) setTimeout(fit)
    }
    window.addEventListener("resize", fit)
    document.addEventListener("reset", handleReset)
    return () => {
      window.removeEventListener("resize", fit)
      document.removeEventListener("reset", handleReset)
    }
  }, [fit])

  return (
    <TextareaBase
      ref={setRefs}
      value={value}
      maxLength={maxLength}
      onInput={(e) => {
        onInput?.(e)
        fit()
      }}
      onTransitionEnd={(e) => {
        onTransitionEnd?.(e)
        keepCaretVisible(e.currentTarget)
      }}
      className={cn(
        "field-sizing-fixed resize-none transition-[color,box-shadow,max-width,min-height,max-height] duration-200 ease-out motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  )
}
