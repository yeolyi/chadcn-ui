// Single source of truth for Progress variants.
//
// To add a new variant:
//   1. packages/ui/src/progress/<slug>.tsx (+ tsup entry, package.json#exports)
//   2. Add an entry below with tagline & description per locale.

import type { ComponentType } from "react"

import { Progress as Sisyphus } from "@chadcn/ui/progress/sisyphus"

import type { Locale } from "@/i18n/strings"

type LocalizedText = { ko: string; en: string }

type Support = "all" | "desktop" | "mobile"

interface ProgressVariantInfo {
  tagline: LocalizedText
  description: LocalizedText
  support?: Support
}

type ProgressProps = Parameters<typeof Sisyphus>[0]

// Slug → React component. Demos hydrate via this map (small bundle, just refs).
export const progressComponents = {
  sisyphus: Sisyphus,
} satisfies Record<string, ComponentType<ProgressProps>>

export type ProgressSlug = keyof typeof progressComponents

// Slug → prose. Used at SSG only; not shipped to the client demos.
const variantInfo: Record<ProgressSlug, ProgressVariantInfo> = {
  sisyphus: {
    tagline: {
      ko: "사용자의 노력을 그대로 반영하는 진행 바",
      en: "A progress bar that reflects the user's own effort",
    },
    description: {
      ko: "진행률은 사용자가 손잡이를 직접 밀어 올린 만큼만 채워집니다. 손을 떼거나 목표 지점에 도달하면 처음으로 되돌아가, 매번 새로운 의지를 검증합니다.",
      en: "Progress fills only as far as the user pushes the handle. On release or arrival it returns to the start, so every attempt verifies fresh commitment.",
    },
  },
}

export function listProgressSlugs(): ProgressSlug[] {
  return (Object.keys(progressComponents) as ProgressSlug[]).sort()
}

export function getProgressVariant(slug: string, locale: Locale) {
  if (!(slug in variantInfo)) return null
  const info = variantInfo[slug as ProgressSlug]
  return {
    tagline: info.tagline[locale],
    description: info.description[locale],
    support: info.support ?? "all",
  }
}
