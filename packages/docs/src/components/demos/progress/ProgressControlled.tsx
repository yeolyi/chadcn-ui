import * as React from "react"

import { Button } from "@/components/ui/button"
import { type ProgressSlug, progressComponents } from "@/lib/progress-components"

export function ProgressControlled({ slug }: { slug: ProgressSlug }) {
  const Progress = progressComponents[slug]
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
}
