import { SaveIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { type TooltipSlug, tooltipComponents } from "@/lib/tooltip-components"

export function TooltipWithIcon({ slug }: { slug: TooltipSlug }) {
  const { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } = tooltipComponents[slug]
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Save">
            <SaveIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Save changes</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
