// Snippets shown in <CodeBlock /> inside progress.{ko,en}.mdx.
// Kept here (not inline in MDX) because MDX strips leading whitespace from
// multi-line template literals embedded in JSX expressions.

export const progressSnippets = (slug: string) => ({
  install: `import { Progress } from "@chadcn/ui/progress/${slug}"`,

  main: `import * as React from "react"
import { Progress } from "@chadcn/ui/progress/${slug}"

export function ProgressDemo() {
  const [progress, setProgress] = React.useState(13)

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500)
    return () => clearTimeout(timer)
  }, [])

  return <Progress value={progress} aria-label="Loading" className="w-[60%]" />
}`,

  label: `import { Progress } from "@chadcn/ui/progress/${slug}"

export function ProgressLabel() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex justify-between text-sm font-medium">
        <span id="upload-label">Upload progress</span>
        <span>66%</span>
      </div>
      <Progress value={66} aria-labelledby="upload-label" />
    </div>
  )
}`,

  controlled: `import * as React from "react"
import { Progress } from "@chadcn/ui/progress/${slug}"
import { Button } from "@/components/ui/button"

export function ProgressControlled() {
  const [progress, setProgress] = React.useState(50)

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-8">
      <Progress value={progress} aria-label="Progress" />
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setProgress((p) => Math.max(0, p - 10))}
        >
          -10
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setProgress((p) => Math.min(100, p + 10))}
        >
          +10
        </Button>
      </div>
    </div>
  )
}`,
})
