import { Button } from "@/components/ui/button"
import { type TooltipSlug, tooltipComponents } from "@/lib/tooltip-components"

export function TooltipDisabled({ slug }: { slug: TooltipSlug }) {
  const { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } = tooltipComponents[slug]
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-block" tabIndex={0}>
            <Button variant="outline" disabled>
              Disabled
            </Button>
          </span>
        </TooltipTrigger>
        <TooltipContent>
          <p>This feature is currently unavailable</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
