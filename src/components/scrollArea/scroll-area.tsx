import * as React from "react"
import { cn } from "../../lib/utils"

export interface ScrollAreaProps
  extends React.HTMLAttributes<HTMLDivElement> {
  maxHeight?: string
  orientation?: "vertical" | "horizontal"
}

export const ScrollArea = React.forwardRef<
  HTMLDivElement,
  ScrollAreaProps
>(
  (
    {
      className,
      maxHeight = "h-64",
      orientation = "vertical",
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        role="region"
        aria-label="Scrollable content"
        className={cn(
          // container look (THIS is the main change)
          "relative w-full rounded-2xl",
          "bg-zinc-950/80 backdrop-blur-md",
          "border border-white/10",
          "shadow-lg",

          // scrolling behavior
          orientation === "vertical"
            ? "overflow-y-auto overflow-x-hidden"
            : "overflow-x-auto overflow-y-hidden",

          // spacing
          "p-4",

          // scrollbar styling (closer to image 1)
          "scrollbar-thin",
          "scrollbar-thumb-rounded-full",
          "scrollbar-thumb-white/20 hover:scrollbar-thumb-white/30",
          "scrollbar-track-transparent",

          maxHeight,
          className
        )}
        {...props}
      />
    )
  }
)

ScrollArea.displayName = "ScrollArea"
