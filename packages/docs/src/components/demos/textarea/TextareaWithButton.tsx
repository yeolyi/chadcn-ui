import { Button } from "@/components/ui/button"
import { type TextareaSlug, textareaComponents } from "@/lib/textarea-components"

export function TextareaWithButton({ slug }: { slug: TextareaSlug }) {
  const Textarea = textareaComponents[slug]
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Textarea placeholder="Type your message here." />
      <Button>Send message</Button>
    </div>
  )
}
