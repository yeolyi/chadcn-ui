import { type TextareaSlug, textareaComponents } from "@/lib/textarea-components"

export function TextareaMaxLength({ slug }: { slug: TextareaSlug }) {
  const Textarea = textareaComponents[slug]
  return <Textarea className="max-w-sm" maxLength={30} placeholder="Up to 30 characters." />
}
