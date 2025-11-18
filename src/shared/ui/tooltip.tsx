"use client";

import * as TooltipPrimitive from "@radix-ui/react-tooltip";

import { cn } from "@/shared/lib/utils";

export function TooltipProvider({ children }: { children: React.ReactNode }) {
  return <TooltipPrimitive.Provider>{children}</TooltipPrimitive.Provider>;
}

export function Tooltip({
  children,
  ...props
}: TooltipPrimitive.TooltipProps & { children: React.ReactNode }) {
  return <TooltipPrimitive.Root {...props}>{children}</TooltipPrimitive.Root>;
}

export function TooltipTrigger({
  children,
  ...props
}: TooltipPrimitive.TooltipTriggerProps & {
  children: React.ReactNode;
}) {
  return (
    <TooltipPrimitive.Trigger asChild {...props}>
      {children}
    </TooltipPrimitive.Trigger>
  );
}

export function TooltipContent({
  className,
  sideOffset = 4,
  ...props
}: TooltipPrimitive.TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          "z-50 rounded-md bg-gray-900 text-white px-3 py-1 text-sm shadow-md animate-in fade-in",
          className
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}
