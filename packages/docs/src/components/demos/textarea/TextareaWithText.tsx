import { type TextareaSlug, textareaComponents } from "@/lib/textarea-components"

export function TextareaWithText({ slug }: { slug: TextareaSlug }) {
  const Textarea = textareaComponents[slug]
  return (
    <div className="grid w-full max-w-sm gap-3">
      <label htmlFor="message-2" className="text-sm font-medium">
        Your message
      </label>
      <Textarea id="message-2" placeholder="Type your message here." />
      <p className="text-sm text-muted-foreground">
        Your message will be copied to the support team.
      </p>
    </div>
  )
}
