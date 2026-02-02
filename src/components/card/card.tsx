import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {cn} from "../../lib/utils"



const cardVariants = cva(
  "rounded-2xl mx-auto text-foreground transition-all max-w-2xl w-full  ",
  {
    variants: {
      variant: {
        default: "shadow-raised border-4 ",
        outlined: "border border-muted",
        elevated: "shadow-raised",
      },
      size: {
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export const Card = ({
  className,
  variant,
  size,
  ...props
}: CardProps) => {
  return (
    <div
      className={cn(cardVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export const CardHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(" text-3xl font-bold  gap-1  border-muted ", className)}
    {...props}
  />
)

export const CardDescription = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        " p-2 text-sm text-gray-700 ",
        className
      )}
      {...props}
    />
  )
}


export const CardContent = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("pt-4 text-md ", className)} {...props} />
)

export const CardFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(" border-t border-muted pt-4", className)}
    {...props}
  />
)