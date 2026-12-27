import * as React from "react"

import { type ProgressSlug, progressComponents } from "@/lib/progress-components"

export function ProgressMain({ slug }: { slug: ProgressSlug }) {
  const Progress = progressComponents[slug]
  const [progress, setProgress] = React.useState(13)

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500)
    return () => clearTimeout(timer)
  }, [])

  return <Progress value={progress} aria-label="Loading" className="w-[60%]" />
}
