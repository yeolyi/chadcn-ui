import { type ProgressSlug, progressComponents } from "@/lib/progress-components"

export function ProgressLabel({ slug }: { slug: ProgressSlug }) {
  const Progress = progressComponents[slug]
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex justify-between text-sm font-medium">
        <span id="upload-label">Upload progress</span>
        <span>66%</span>
      </div>
      <Progress value={66} aria-labelledby="upload-label" />
    </div>
  )
}
