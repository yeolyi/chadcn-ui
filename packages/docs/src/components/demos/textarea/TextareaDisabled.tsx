import { type TextareaSlug, textareaComponents } from "@/lib/textarea-components"

export function TextareaDisabled({ slug }: { slug: TextareaSlug }) {
  const Textarea = textareaComponents[slug]
  return <Textarea className="max-w-sm" placeholder="Type your message here." disabled />
}
