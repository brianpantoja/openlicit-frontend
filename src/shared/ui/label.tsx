import { cn } from "@/shared/lib/utils";
import { LabelHTMLAttributes } from "react";

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  error?: boolean;
}

export const Label = ({ className, error, ...props }: LabelProps) => (
  <label
    className={cn(
      "text-sm font-medium",
      error ? "text-red-600" : "text-gray-700",
      className
    )}
    {...props}
  />
);
