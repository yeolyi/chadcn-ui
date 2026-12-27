import { Button } from "@/components/ui/button"
import { type TooltipSlug, tooltipComponents } from "@/lib/tooltip-components"

export function TooltipMain({ slug }: { slug: TooltipSlug }) {
  const { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } = tooltipComponents[slug]
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover</Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Add to library</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
