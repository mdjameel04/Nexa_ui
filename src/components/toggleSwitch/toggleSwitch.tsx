import * as React from "react"
import {cn} from "../../lib/utils"

export interface SwitchProps 
extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    checked?: boolean
    onCheckedChange? : (checked:boolean) => void
}

export const ToggleSwitch = React.forwardRef<HTMLButtonElement,SwitchProps>((
    { className,
        checked=false,
        onCheckedChange,
        disabled,
        ...props
    }, 
    ref
)=>{
    return (
        <div>
     <button
      ref={ref}
      role="switch"
       aria-checked={checked}
        disabled={disabled}
        onClick={() => onCheckedChange?.(!checked)}
        className={cn(
               "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
          checked ? "bg-primary" : "bg-muted",
          disabled && "opacity-50 cursor-not-allowed",
          className
        )}
        {...props}
     >
      <span
          className={cn(
            "inline-block h-5 w-5 transform rounded-full bg-background transition-transform cursor-pointer",
            checked ? "translate-x-5" : "translate-x-1"
          )}
        />
     </button>
        </div>
    )
})