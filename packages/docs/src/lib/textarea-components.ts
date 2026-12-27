// Single source of truth for Textarea variants.
//
// To add a new variant:
//   1. packages/ui/src/textarea/<slug>.tsx (+ tsup entry, package.json#exports)
//   2. Add an entry below with tagline & description per locale.

import type { ComponentType } from "react"

import { Textarea as Terse } from "@chadcn/ui/textarea/terse"

import type { Locale } from "@/i18n/strings"

type LocalizedText = { ko: string; en: string }

type Support = "all" | "desktop" | "mobile"

interface TextareaVariantInfo {
  tagline: LocalizedText
  description: LocalizedText
  support?: Support
}

type TextareaProps = Parameters<typeof Terse>[0]

// Slug → React component. Demos hydrate via this map (small bundle, just refs).
export const textareaComponents = {
  terse: Terse,
} satisfies Record<string, ComponentType<TextareaProps>>

export type TextareaSlug = keyof typeof textareaComponents

// Slug → prose. Used at SSG only; not shipped to the client demos.
const variantInfo: Record<TextareaSlug, TextareaVariantInfo> = {
  terse: {
    tagline: {
      ko: "간결한 글쓰기를 돕는 텍스트 영역",
      en: "A textarea that encourages concise writing",
    },
    description: {
      ko: "글이 길어질수록 입력 영역이 단계적으로 줄어듭니다. 사용자가 문장을 신중하게 다듬도록 유도하며, 내용을 지우면 공간이 다시 확보됩니다.",
      en: "The field contracts as text accumulates, guiding the user toward careful phrasing. Removing text restores the space.",
    },
  },
}

export function listTextareaSlugs(): TextareaSlug[] {
  return (Object.keys(textareaComponents) as TextareaSlug[]).sort()
}

export function getTextareaVariant(slug: string, locale: Locale) {
  if (!(slug in variantInfo)) return null
  const info = variantInfo[slug as TextareaSlug]
  return {
    tagline: info.tagline[locale],
    description: info.description[locale],
    support: info.support ?? "all",
  }
}
