// Single source of truth for Tooltip variants. Mirrors button-components.ts.
//
// To add a new variant:
//   1. packages/ui/src/tooltip/<slug>.tsx (+ tsup entry, package.json#exports)
//   2. Add an entry below with tagline & description per locale.

import * as Eclipse from "@chadcn/ui/tooltip/eclipse"

import type { Locale } from "@/i18n/strings"

type LocalizedText = { ko: string; en: string }

type Support = "all" | "desktop" | "mobile"

interface TooltipVariantInfo {
  tagline: LocalizedText
  description: LocalizedText
  support?: Support
}

type TooltipParts = Pick<
  typeof Eclipse,
  "Tooltip" | "TooltipContent" | "TooltipProvider" | "TooltipTrigger"
>

// Slug → component parts. Demos hydrate via this map.
export const tooltipComponents = {
  eclipse: Eclipse,
} satisfies Record<string, TooltipParts>

export type TooltipSlug = keyof typeof tooltipComponents

// Slug → prose. Used at SSG only; not shipped to the client demos.
const variantInfo: Record<TooltipSlug, TooltipVariantInfo> = {
  eclipse: {
    support: "desktop",
    tagline: {
      ko: "읽을수록 가독성이 높아지는 툴팁",
      en: "A tooltip that grows more legible the longer it is read",
    },
    description: {
      ko: "사용자가 머무르는 동안 설명이 점점 커져 마지막에는 화면 전체를 채웁니다. 주변 요소를 차단해 설명에 집중하는 시간을 보호하며, 클릭하면 확인한 것으로 간주해 닫힙니다.",
      en: "The description keeps enlarging while the user stays, until it fills the screen. Surrounding distractions are blocked to protect reading time, and a click confirms it as read.",
    },
  },
}

export function listTooltipSlugs(): TooltipSlug[] {
  return (Object.keys(tooltipComponents) as TooltipSlug[]).sort()
}

export function getTooltipVariant(slug: string, locale: Locale) {
  if (!(slug in variantInfo)) return null
  const info = variantInfo[slug as TooltipSlug]
  return {
    tagline: info.tagline[locale],
    description: info.description[locale],
    support: info.support ?? "all",
  }
}
