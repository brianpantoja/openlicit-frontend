// src/shared/ui/button.tsx
import * as React from "react";
import { cn } from "@/shared/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "destructive";
  loading?: boolean;
  size?: "sm" | "md" | "lg" | "icon";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant = "primary", 
    size = "md",
    loading = false, 
    children, 
    ...props 
  }, ref) => {
    
    const sizeClasses = {
      sm: "px-3 py-1 text-sm",
      md: "px-4 py-2 text-base",
      lg: "px-6 py-3 text-lg",
      icon: "p-2",
    };

    return (
      <button
        ref={ref}
        disabled={loading || props.disabled}
        className={cn(
          // Base styles
          "inline-flex items-center justify-center rounded-lg font-medium transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-offset-2",
          "disabled:opacity-50 disabled:cursor-not-allowed",

          // Size
          sizeClasses[size],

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
    );
  }
);

Button.displayName = "Button";
