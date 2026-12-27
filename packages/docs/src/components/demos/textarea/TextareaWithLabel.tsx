import { type TextareaSlug, textareaComponents } from "@/lib/textarea-components"

export function TextareaWithLabel({ slug }: { slug: TextareaSlug }) {
  const Textarea = textareaComponents[slug]
  return (
    <div className="grid w-full max-w-sm gap-3">
      <label htmlFor="message" className="text-sm font-medium">
        Your message
      </label>
      <Textarea id="message" placeholder="Type your message here." />
    </div>
  )
}
