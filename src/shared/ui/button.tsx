import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/shared/lib/utils"
import { ButtonHTMLAttributes, forwardRef } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "destructive"
  loading?: boolean
}


export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", loading = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={loading || props.disabled}
        className={cn(
          // Base styles
          "inline-flex items-center justify-center rounded-lg px-4 py-2 font-medium transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-offset-2",
          "disabled:opacity-50 disabled:cursor-not-allowed",

          // Variants
          variant === "primary" &&
            "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
          variant === "secondary" &&
            "bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-gray-300",
          variant === "ghost" &&
            "text-gray-600 hover:bg-gray-50 focus:ring-gray-200",
          variant === "outline" &&
            "border border-gray-300 text-gray-800 bg-transparent hover:bg-gray-50 focus:ring-gray-300",
          variant === "destructive" &&
            "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",

          className
        )}
        {...props}
      >
        {loading ? "Cargando..." : children}
      </button>
    )
  }
)

Button.displayName = "Button"
