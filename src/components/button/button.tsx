import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const buttonVariants = cva(
 "inline-flex justify-center items-center cursor-pointer hover:opacity-90 focus-visible:ring-foreground focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none rounded-xl border-4 border-foreground border-background shadow-raised bg-linear-to-tl disabled:opacity-50 disabled:pointer-events-none font-medium duration-300 transition-all"
 ,
  {
    variants: {
      variant: {
        default: "bg-background text-foreground border border-muted hover:bg-muted",
        primary: "text-white bg-primary hover:bg-primary/70",
        destructive: "text-white hover:bg-red-600 bg-destructive",
        warning : "text-white bg-warning",
        secondary: "text-white from-secondary/60 to-secondary/60 hover:bg-secondary "
      },
      size: {
        sm: "h-8 px-3",
        md: "h-12 px-6",
        lg: "h-14 px-8 text-lg",
      },
      shape : {
       icon: "h-10 w-10 rounded-full p-0 [&>svg]:size-5",
      }
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant,
      size,
      shape,
      loading = false,
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        {...props}                     // ✅ merged user props
        disabled={loading || disabled} // ✅ internal logic wins
        className={cn(
          buttonVariants({ variant, size, shape }),
          className
        )}
      

      >
        {loading ? "Loading..." : children}
      </button>
    )
  }
)

