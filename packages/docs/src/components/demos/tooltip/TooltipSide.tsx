import { Button } from "@/components/ui/button"
import { type TooltipSlug, tooltipComponents } from "@/lib/tooltip-components"

const sides = ["left", "top", "bottom", "right"] as const

export function TooltipSide({ slug }: { slug: TooltipSlug }) {
  const { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } = tooltipComponents[slug]
  return (
    <TooltipProvider>
      <div className="flex flex-wrap gap-2">
        {sides.map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline" className="capitalize">
                {side}
              </Button>
            </TooltipTrigger>
            <TooltipContent side={side}>
              <p>Add to library</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}
