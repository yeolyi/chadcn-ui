// Snippets shown in <CodeBlock /> inside textarea.{ko,en}.mdx.
// Kept here (not inline in MDX) because MDX strips leading whitespace from
// multi-line template literals embedded in JSX expressions.

export const textareaSnippets = (slug: string) => ({
  install: `import { Textarea } from "@chadcn/ui/textarea/${slug}"`,

  main: `import { Textarea } from "@chadcn/ui/textarea/${slug}"

export function TextareaDemo() {
  return <Textarea className="max-w-sm" placeholder="Type your message here." />
}`,

  disabled: `import { Textarea } from "@chadcn/ui/textarea/${slug}"

export function TextareaDisabled() {
  return <Textarea className="max-w-sm" placeholder="Type your message here." disabled />
}`,

  withLabel: `import { Textarea } from "@chadcn/ui/textarea/${slug}"

export function TextareaWithLabel() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <label htmlFor="message" className="text-sm font-medium">
        Your message
      </label>
      <Textarea id="message" placeholder="Type your message here." />
    </div>
  )
}`,

  withText: `import { Textarea } from "@chadcn/ui/textarea/${slug}"

export function TextareaWithText() {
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
}`,

  withButton: `import { Textarea } from "@chadcn/ui/textarea/${slug}"
import { Button } from "@/components/ui/button"

export function TextareaWithButton() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Textarea placeholder="Type your message here." />
      <Button>Send message</Button>
    </div>
  )
}`,

  maxLength: `import { Textarea } from "@chadcn/ui/textarea/${slug}"

export function TextareaMaxLength() {
  return <Textarea className="max-w-sm" maxLength={30} placeholder="Up to 30 characters." />
}`,
})
